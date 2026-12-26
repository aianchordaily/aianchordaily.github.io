(()=>{const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let still=calm;try{still=calm||localStorage.still==='1'}catch{}
const root=document.documentElement,vids=qa('video[data-src]'),seen=new Set();
const run=v=>{if(!v.src)v.src=v.dataset.src;if(still){v.pause();v.controls=!v.closest('a')}else{v.controls=false;v.play().catch(()=>{})}};
const io=new IntersectionObserver(es=>es.forEach(x=>{const v=x.target;if(x.isIntersecting){seen.add(v);if(!still||v.src)run(v)}else{seen.delete(v);v.pause()}}),{rootMargin:'100px'});vids.forEach(v=>io.observe(v));
const stop=q('#still'),show=()=>{root.classList.toggle('still',still);if(stop)stop.textContent=still?'Play moving pictures':'Pause moving pictures'};show();
if(stop)stop.onclick=()=>{still=!still;try{localStorage.still=still?'1':'0'}catch{}show();vids.forEach(v=>{if(still)v.pause();else if(seen.has(v))run(v)})};
if(!still&&'IntersectionObserver' in window){const rooms=qa('.room');rooms.forEach(r=>r.classList.add('dim'));const on=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('dim');on.unobserve(x.target)}}),{threshold:.3});rooms.forEach(r=>on.observe(r))}
const m=q('.min');if(m&&matchMedia('(min-width:960px)').matches)m.open=true;
const s=q('.slides');if(s){const go=d=>s.scrollBy({left:d*(q('li',s).offsetWidth+14),behavior:still?'auto':'smooth'});qa('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));s.onkeydown=k=>{if(k.key==='ArrowRight'){k.preventDefault();go(1)}if(k.key==='ArrowLeft'){k.preventDefault();go(-1)}}}
const b=q('.bolt');if(b){const f=JSON.parse(b.dataset.faces);let i=0;b.onclick=()=>{const g=q('img',b);if(g){i=(i+1)%f.length;g.src=f[i]}}}
const P=window.POSTS,box=q('#q');if(!P||!box)return;const base=box.dataset.base,tail=box.dataset.tail;
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');P.forEach(p=>p.k=norm([p.n,'#'+p.n,p.t,p.s,p.r,p.c].join(' ')));
const find=(t,r,c,m)=>{const w=norm(t).split(/\s+/).filter(Boolean);return P.filter(p=>(!r||p.i===r)&&(!c||p.c.split('/').includes(c))&&(!m||(m==='-'?!p.m:p.m===m))&&w.every(x=>/^#?\d+$/.test(x)?p.n===x.replace('#','').padStart(3,'0')||p.k.includes(' '+x):p.k.includes(x)))};
const href=p=>base+'posts/'+p.u+'/'+tail,el=(t,o={},...k)=>{const x=Object.assign(document.createElement(t),o);x.append(...k);return x};
const hits=q('.hits');if(hits){const draw=()=>{const t=box.value.trim();hits.hidden=!t;if(!t)return;if(norm(t)==='bolt'){hits.replaceChildren(el('p',{className:'egg'},el('img',{src:base+'assets/art/bolt-surprised.webp',alt:'Bolt'}),'You found me! I live at the front desk.'));return}const f=find(t);hits.replaceChildren(...f.slice(0,5).map(p=>el('a',{href:href(p)},el('b',{},p.t),el('small',{},[p.r,p.d].filter(Boolean).join(', ')))),f.length?el('a',{href:base+'posts/'+tail+'#'+encodeURIComponent(t)},f.length===1?'See it in the list':`See all ${f.length} stories`):el('p',{},'No story has that word yet. Try a company, like Google.'))};
box.oninput=draw;box.onkeydown=k=>{if(k.key==='Escape'){hits.hidden=true}if(k.key==='Enter'){const a=q('a',hits);if(a)a.click()}};addEventListener('click',x=>{if(!x.target.closest('.find'))hits.hidden=true})}
const list=q('#list');if(list){const r=q('#r'),c=q('#c'),m=q('#t'),cnt=q('#count'),more=q('#more');let n=24;const card=p=>{const th=el('span',{className:'th'+(p.g?'':' d')},el('img',{src:base+p.a,alt:'',loading:'lazy'}));th.style.background=p.w;const d=el('div',{},el('p',{className:'meta'},[p.r,p.d||'Post '+p.n].join(', ')),el('h3',{},p.t),el('p',{},p.s));return el('a',{className:'card',href:href(p)},th,d)};
const draw=()=>{const f=find(box.value,r.value,c.value,m.value);list.replaceChildren(...f.slice(0,n).map(card));cnt.textContent=f.length===1?'1 story':f.length+' stories';more.hidden=f.length<=n};
const read=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h)return;const o=[...c.options].find(x=>x.value.toLowerCase().replace(/\W+/g,'-')===h);if(o)c.value=o.value;else box.value=h};
read();draw();[box,r,c,m].forEach(x=>x.addEventListener('input',()=>{n=24;draw()}));more.onclick=()=>{n+=24;draw()};addEventListener('hashchange',()=>{read();draw()})}
})();
(()=>{const g=document.querySelector('#g');if(!g)return;const w=[...document.querySelectorAll('.word')],n=document.querySelector('#gn');
g.oninput=()=>{const t=g.value.toLowerCase().trim();let k=0;w.forEach(x=>{const ok=!t||x.textContent.toLowerCase().includes(t);x.hidden=!ok;k+=ok});n.textContent=k===1?'1 word':k+' words'}})();
