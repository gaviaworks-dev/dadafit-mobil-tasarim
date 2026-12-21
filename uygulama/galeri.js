/* Bütün ekranlar: DF.ekran() ile eklenen her ekran ve hâli, grup grup. Telefon görünür olunca çizilir. */
(function(){
const SIRA=['Açılış','Bugün','Egzersiz','Program','Dönüşüm ve ilerleme','Arkadaşlar','Keşfet','Hesap','Durum ekranları'];
const L=Object.values(DF.ekranlar).filter(t=>t.galeri!==false),g=[...new Set([...SIRA,...L.map(t=>t.grup)])].filter(x=>L.some(t=>t.grup===x));
const kare=t=>[{rota:t.id+(t.ornek?'/'+t.ornek:''),ad:t.ad},...(t.haller||[]).map(h=>({rota:t.id+(h.p!==undefined?'/'+encodeURIComponent(h.p):'')+(h.hal?'?hal='+h.hal:''),ad:h.ad,orta:h.orta,sonra:h.sonra}))];
const el=document.getElementById('galeri'),H={};let say=0;
const sorgu=o=>{const q=new URLSearchParams(location.search);if(o)q.set('orta',o);return [...q].length?'?'+q:'';};
el.innerHTML=g.map((x,i)=>{const k=L.filter(t=>t.grup===x).sort((a,b)=>(a.sira||50)-(b.sira||50)).flatMap(kare);say+=k.length;
  return `<section data-g="${x}" id="g${i}"><h2 class="bolum">${x} <small style="font-weight:500;color:var(--muted)">${k.length}</small></h2><div class="df-galeri">${k.map(h=>{const id='k'+Object.keys(H).length;H[id]=h;return `<div class="tel-kutu"><div class="tel-ad">${h.ad}</div><div class="df-yer" id="${id}"></div><a href="uygulama.html${sorgu(h.orta)}#/${h.rota}">Telefonda aç</a></div>`;}).join('')}</div></section>`;}).join('');
const io=new IntersectionObserver(l=>l.forEach(x=>{const y=x.target;if(x.isIntersecting&&!y.dataset.c){y.dataset.c=1;const h=H[y.id];y.classList.remove('df-yer');y.innerHTML=DF.telefon(h.orta?`data-orta="${h.orta}"`:'');const e=DF.git(y.firstElementChild,h.rota,{kok:1});if(h.sonra)h.sonra(e);}}),{rootMargin:'600px'});
document.querySelectorAll('.df-yer').forEach(x=>io.observe(x));
const s=document.getElementById('suz');s.innerHTML=[`<button type="button" aria-pressed="true" data-s="">Tümü (${say})</button>`,...g.map(x=>`<button type="button" aria-pressed="false" data-s="${x}">${x}</button>`)].join('');
const suz=a=>{s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===a));el.querySelectorAll('section').forEach(x=>x.hidden=!!a&&x.dataset.g!==a);};
s.addEventListener('click',o=>{const b=o.target.closest('button');if(b)suz(b.dataset.s);});
})();
