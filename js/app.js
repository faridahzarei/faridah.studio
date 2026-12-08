/* Site logic (rendering, routing, lightbox, animations). Normally no need to edit. */
const $=s=>document.querySelector(s),li=a=>a.map(x=>`<li>${x}</li>`).join('');
const ph=t=>`<div class="need">${t}</div>`;
$('#himg').innerHTML=HERO_IMAGE?`<img class="p" src="${HERO_IMAGE}" alt="Interior by Faridah Studio">`:'<img class="f" src="images/brand/faridah-studio-logo.png" alt="Faridah Studio — Interior Design logo" width="440" height="680">';
$('#tick').innerHTML=[0,1,2,3].map(()=>PROJECTS.map(p=>`<span>${p.title}</span><span>·</span>`).join('')).join('');
$('#works').innerHTML=PROJECTS.map((p,i)=>`<div class="work ${p.layout||'wa'} rv"><a class="im" href="#p-${p.slug}" aria-label="View ${p.title}"${p.fit?' style="background:#111a33"':''}>${p.cover?`<img loading="lazy" src="${p.cover}" alt="${p.title}"${p.fit?' style="object-fit:contain"':(p.pos?` style="object-position:${p.pos}"`:'')}>`:ph('Image needed')}</a><div class="txt"><span class="n">0${i+1} — ${p.category}</span><h3>${p.title}</h3><p>${p.desc||''}</p><a class="more" href="#p-${p.slug}">View case study →</a></div></div>`).join('');
$('#jobs').innerHTML=JOBS.map(j=>`<div class="job rv"><div class="y">${j.y}</div><div class="t"><h3>${j.t}</h3><div class="m">${j.o}${j.m?' — '+j.m:''}</div><ul>${li(j.i)}</ul></div></div>`).join('');
$('#sk').innerHTML=li(SKILLS);$('#sw').innerHTML=SOFTWARE.map(s=>`<span>${s}</span>`).join('');$('#lg').innerHTML=li(LANGS);$('#mb').innerHTML=li(MEMB);$('#soft').innerHTML=li(SOFT);
const L=(l,v,u)=>`<div><span class="lab">${l}</span>${u?`<a href="${u}" ${u.startsWith('http')?'target="_blank" rel="noopener"':''}>${v}</a>`:`<span class="v" >${v}</span>`}</div>`;
$('#cg').innerHTML=L('Location','Jeddah, Saudi Arabia','')+L('Email',CONTACT.email,'mailto:'+CONTACT.email)+L('WhatsApp',CONTACT.phone,CONTACT.whatsapp)+L('LinkedIn',CONTACT.linkedin?'View profile':'Add URL',CONTACT.linkedin);

function blk(b){const h=b.heading?`<h2>${b.heading}</h2>`:'';
 if(b.type=='drawings')return DRAWINGS.map(g=>`<div class="dg rv">${g.group}<small>${g.items.length} drawings</small></div><div class="dgrid">${g.items.map(i=>`<figure class="rv"><img loading="lazy" src="${IMG[i.img]}" alt="${g.group} — ${i.cap}"><figcaption><b>${i.img.slice(1)}</b>${i.cap}</figcaption></figure>`).join('')}</div>`).join('');
 if(b.type=='text'&&b.body)return`<div class="blk rv">${h}<div class="c"><p>${b.body}</p></div></div>`;
 if(b.type=='list'&&b.items&&b.items.length)return`<div class="blk rv">${h}<div class="c"><ul>${li(b.items)}</ul></div></div>`;
 if(b.type=='image'&&b.src)return`<div class="g rv"><figure><img loading="lazy" src="${b.src}" alt="${b.caption||''}">${b.caption?`<figcaption>${b.caption}</figcaption>`:''}</figure></div>`;
 if(b.type=='images'&&b.items&&b.items.length)return`<div class="g ${b.layout||'two'} rv">${b.items.map(i=>`<figure><img loading="lazy" src="${i.src}" alt="${i.caption||''}">${i.caption?`<figcaption>${i.caption}</figcaption>`:''}</figure>`).join('')}</div>`;return''}
function show(slug){const i=PROJECTS.findIndex(p=>p.slug==slug);if(i<0){location.hash='work';return}
 const p=PROJECTS[i],pv=PROJECTS[(i+PROJECTS.length-1)%PROJECTS.length],nx=PROJECTS[(i+1)%PROJECTS.length];
 const f=[p.category,p.sub,p.location].filter(Boolean).map(x=>`<span class="lab">${x}</span>`).join('');
 document.title=p.title+' — Faridah Studio';
 $('#db').innerHTML=`<a class="back" href="#work"><i>←</i> Back to Selected Works</a><h1>${p.title}</h1><div class="facts">${f}</div><div class="im cover${p.fit?' fit':''}${p.sq?' sq':''}"${p.fit?' style="background:#111a33"':''}>${p.cover?`<img src="${p.cover}" alt="${p.title}"${p.pos?` style="object-position:${p.pos}"`:''}>`:ph('Cover image needed')}</div>${(p.blocks||[]).map(blk).join('')}${PROJECTS.length>1?`<div class="pn"><a href="#p-${pv.slug}"><small>← Previous</small>${pv.title}</a><a href="#p-${nx.slug}" style="text-align:right"><small>Next →</small>${nx.title}</a></div>`:''}`;
 document.body.classList.add('pj');scrollTo(0,0);obs()}
function route(){const h=location.hash.slice(1),go=()=>{if(h.startsWith('p-'))return show(h.slice(2));const was=document.body.classList.contains('pj');document.body.classList.remove('pj');document.title='Faridah Studio — Faridah Zarei, Interior Designer · Jeddah';if(was){obs();setTimeout(()=>(document.getElementById(h)||$('#work')).scrollIntoView(),30)}};
 document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(go):go()}
addEventListener('hashchange',route);
let io;function obs(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.rv').forEach(e=>io.observe(e))}
const lb=$('#lb');lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>e.key=='Escape'&&lb.classList.remove('on'));
document.addEventListener('click',e=>{const i=e.target.closest('#detail .g img,#detail .cover img,#detail .dgrid img');if(i){lb.innerHTML=`<img src="${i.src}" alt="">`;lb.classList.add('on')}});
const hd=$('#hd'),bg=hd.querySelector('.bg');bg.onclick=()=>{const o=hd.classList.toggle('open');bg.setAttribute('aria-expanded',o)};hd.querySelectorAll('nav a').forEach(a=>a.onclick=()=>hd.classList.remove('open'));
obs();route();
