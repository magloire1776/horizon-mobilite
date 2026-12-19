{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i);
const LANGS=['fr','en','es','ru','pt'];
let L='fr';try{L=localStorage.getItem('hm-lang')||'fr'}catch(e){}
if(!LANGS.includes(L))L='fr';

const boot=()=>{
const H=window.HM,X=(window.HM_LANG&&window.HM_LANG[L])||{},page=document.body.dataset.page;
const tr=(k,v)=>{let s=(X.ui&&X.ui[k])||window.HM_UI[k]||k;if(v)for(const a in v)s=s.split('{'+a+'}').join(v[a]);return s};
const P=k=>Object.assign({},H.pays[k],(X.pays&&X.pays[k])||{});
const O=o=>{const x=X.opps&&X.opps[o.id];return x?Object.assign({},o,{n:x[0]||o.n,d:x[1]||o.d}):o};
const NI=k=>(X.niveaux&&X.niveaux[k])||H.niveaux[k].intro;
const lv=n=>tr('lv.'+n),cn=p=>tr('c.'+p),ty=t=>tr('type.'+t);
const CIB=c=>tr('cib.'+c),ORD={togo:0,afrique:1,tous:2};
const nk=n=>n.toLowerCase();
const sortC=a=>a.slice().sort((x,y)=>ORD[x.c]-ORD[y.c]);
const FL={
canada:'<svg viewBox="0 0 40 20"><rect width="40" height="20" fill="#fff"/><rect width="10" height="20" fill="#d52b1e"/><rect x="30" width="10" height="20" fill="#d52b1e"/><path transform="translate(20 10.4) scale(.15) translate(-50 -52)" fill="#d52b1e" d="M50 5L58 22L68 17L64 42L78 30L82 38L96 35L90 50L96 55L72 72L76 80L53 77L53 97L47 97L47 77L24 80L28 72L4 55L10 50L4 35L18 38L22 30L36 42L32 17L42 22Z"/></svg>',
france:'<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce1126"/></svg>',
belgique:'<svg viewBox="0 0 15 13"><rect width="5" height="13" fill="#000"/><rect x="5" width="5" height="13" fill="#fdda24"/><rect x="10" width="5" height="13" fill="#ef3340"/></svg>',
suisse:'<svg viewBox="0 0 32 32"><rect width="32" height="32" fill="#da291c"/><rect x="13" y="6" width="6" height="20" fill="#fff"/><rect x="6" y="13" width="20" height="6" fill="#fff"/></svg>',
russie:'<svg viewBox="0 0 9 6"><rect width="9" height="2" fill="#fff"/><rect y="2" width="9" height="2" fill="#0039a6"/><rect y="4" width="9" height="2" fill="#d52b1e"/></svg>'};
const ART={
canada:'<svg viewBox="0 0 100 100"><path fill="#d52b1e" stroke="#fff" stroke-width="3" d="M50 5L58 22L68 17L64 42L78 30L82 38L96 35L90 50L96 55L72 72L76 80L53 77L53 97L47 97L47 77L24 80L28 72L4 55L10 50L4 35L18 38L22 30L36 42L32 17L42 22Z"/></svg>',
france:'<svg viewBox="0 0 100 100"><path fill="#26334a" stroke="#fff" stroke-width="2" d="M50 2L54 40L66 96L56 96C54 82 46 82 44 96L34 96L46 40Z"/><rect x="38" y="56" width="24" height="4" fill="#fff"/><rect x="43" y="34" width="14" height="3" fill="#fff"/></svg>',
belgique:'<svg viewBox="0 0 100 100" stroke="#fff" stroke-width="4"><path d="M50 50L22 22M50 50L78 22M50 50L78 78M50 50L22 78M22 78L14 98M78 78L86 98M22 22L78 22M22 78L78 78" fill="none"/><g fill="#c9d3de"><circle cx="50" cy="50" r="12"/><circle cx="22" cy="22" r="9"/><circle cx="78" cy="22" r="9"/><circle cx="78" cy="78" r="9"/><circle cx="22" cy="78" r="9"/></g></svg>',
suisse:'<svg viewBox="0 0 100 100"><path d="M2 92L36 24L54 54L68 36L98 92Z" fill="#5d7690"/><path d="M36 24L26 44L34 40L42 48L47 36ZM68 36L60 48L68 46L76 52Z" fill="#fff"/></svg>',
russie:'<svg viewBox="0 0 100 100"><rect x="28" y="56" width="44" height="40" fill="#f4e7d0" stroke="#fff" stroke-width="2"/><rect x="44" y="74" width="12" height="22" rx="6" fill="#8a3b2b"/><path d="M50 8C50 18 70 26 70 40C70 50 60 56 50 56C40 56 30 50 30 40C30 26 50 18 50 8Z" fill="#d52b1e" stroke="#fff" stroke-width="2"/><path d="M40 34Q50 44 60 34M36 44Q50 54 64 44" stroke="#fff" stroke-width="3" fill="none"/><rect x="48.5" y="0" width="3" height="10" fill="#f5c542"/></svg>'};
const MK='<svg viewBox="0 0 128 128" width="100%" height="100%"><circle cx="64" cy="64" r="64" fill="#3a9cf5"/><circle cx="64" cy="82" r="33" fill="#ff5a3c"/><path d="M0 82H128V128H0Z" fill="#1f6fbf"/><g transform="translate(68 50) rotate(-28) scale(.64)"><path d="M-62 0C-62-7-50-9-40-9L48-9C60-9 70-4 70 0C70 4 60 9 48 9L-40 9C-50 9-62 7-62 0Z M2-7L-22-52L-6-52L32-7Z M2 7L-22 52L-6 52L32 7Z M-48-6L-60-28L-48-28L-34-6Z" fill="#fff"/></g></svg>';
const banner=(o,big)=>{const k=nk(o.p[0]);return `<div class="ban t-${o.t}${big?' big':''}" aria-hidden="${big?'false':'true'}"><div class="ban-top"><span class="ban-mk">${MK}</span><span>horizonmobilite.xyz</span></div><div class="ban-txt"><span class="ban-type">${esc(ty(o.t))}</span><strong class="ban-name">${esc(o.n)}</strong><span class="ban-lv">${o.niv.map(n=>esc(lv(n))).join(' · ')} — ${o.p.map(p=>esc(cn(p))).join(', ')}</span></div><span class="ban-pub c-${o.c}">${esc(CIB(o.c))}</span><div class="ban-art"><span class="ban-land">${ART[k]||''}</span><span class="ban-flags">${o.p.map(p=>FL[nk(p)]?`<span class="flag">${FL[nk(p)]}</span>`:'').join('')}</span></div></div>`};
const flag=(k,c)=>FL[k]?`<span class="flag ${c||''}" role="img" aria-label="${esc(cn(H.pays[k].n))}">${FL[k]}</span>`:'';
const OPPS=H.opps.map(O);
const card=o=>`<a class="opp" href="opportunite.html#${o.id}">${banner(o)}<div class="meta"><span class="t">${esc(ty(o.t))}</span><span class="c-${o.c}">${esc(CIB(o.c))}</span><span>${o.p.map(p=>esc(cn(p))).join(' · ')}</span></div><h3>${esc(o.n)}</h3><p>${o.niv.map(n=>esc(lv(n))).join(', ')}</p><span class="go">${esc(tr('common.see'))}</span></a>`;
const setTitle=s=>{document.title=s+' – Horizon Mobilité'};

/* textes fixes */
document.documentElement.lang=L;
document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=tr(e.dataset.i)});
document.querySelectorAll('[data-ip]').forEach(e=>{e.placeholder=tr(e.dataset.ip);e.setAttribute('aria-label',tr(e.dataset.ip))});
const tt=document.querySelector('title[data-t]');if(tt)setTitle(tr(tt.dataset.t));
if(page==='index')document.title='Horizon Mobilité';

/* langue */
const ls=$('lang');ls.value=L;
ls.addEventListener('change',()=>{try{localStorage.setItem('hm-lang',ls.value)}catch(e){}location.reload()});

/* accessibilité */
let A={};try{A=JSON.parse(localStorage.getItem('hm-a11y')||'{}')}catch(e){}
const root=document.documentElement,panel=$('a11yPanel'),btn=$('a11yBtn');
const applyA=()=>{
  if(A.z&&A.z!=='1')root.dataset.zoom=A.z;else delete root.dataset.zoom;
  root.classList.toggle('hc',!!A.hc);root.classList.toggle('ul',!!A.ul);root.classList.toggle('rm',!!A.rm);
  $('aHc').checked=!!A.hc;$('aUl').checked=!!A.ul;$('aRm').checked=!!A.rm;
  panel.querySelectorAll('[data-z]').forEach(b=>b.setAttribute('aria-pressed',(A.z||'1')===b.dataset.z));
  try{localStorage.setItem('hm-a11y',JSON.stringify(A))}catch(e){}
};
btn.addEventListener('click',()=>{const o=panel.hidden;panel.hidden=!o;btn.setAttribute('aria-expanded',o);if(o)panel.querySelector('button').focus()});
$('aClose').addEventListener('click',()=>{panel.hidden=true;btn.setAttribute('aria-expanded',false);btn.focus()});
panel.addEventListener('keydown',e=>{if(e.key==='Escape')$('aClose').click()});
panel.querySelectorAll('[data-z]').forEach(b=>b.addEventListener('click',()=>{A.z=b.dataset.z;applyA()}));
$('aHc').addEventListener('change',e=>{A.hc=e.target.checked;applyA()});
$('aUl').addEventListener('change',e=>{A.ul=e.target.checked;applyA()});
$('aRm').addEventListener('change',e=>{A.rm=e.target.checked;applyA()});
$('aReset').addEventListener('click',()=>{A={};applyA();stopRead()});
const VL={fr:'fr-FR',en:'en-US',es:'es-ES',ru:'ru-RU',pt:'pt-PT'};
const stopRead=()=>{try{speechSynthesis.cancel()}catch(e){}};
$('aStop').addEventListener('click',stopRead);
$('aRead').addEventListener('click',()=>{
  if(!('speechSynthesis' in window)){$('aMsg').textContent=tr('a11y.noVoice');return}
  stopRead();
  const txt=$('main').innerText.replace(/\s+/g,' ').trim();
  const parts=txt.match(/[^.!?…:]+[.!?…:]*/g)||[txt];
  const voice=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(L));
  parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());u.lang=VL[L];if(voice)u.voice=voice;u.rate=.95;speechSynthesis.speak(u)});
});
addEventListener('pagehide',stopRead);
applyA();

/* pages */
if(page==='destinations'){
  $('destList').innerHTML=Object.keys(H.pays).map(k=>{const d=P(k);return `<a class="tile" href="pays.html#${k}">${flag(k,'sm')}<span style="color:var(--coral);font-weight:600;font-size:14px">${esc(d.t)}</span><h3>${esc(cn(d.n))}</h3><p>${esc(d.intro)}</p><span class="go">${esc(tr('common.discover'))}</span></a>`}).join('');
}

if(page==='pays'){
  const show=()=>{
    const k0=(location.hash||'#canada').slice(1),k=H.pays[k0]?k0:'canada',d=P(k),name=cn(d.n);
    setTitle(name);
    $('pNom').textContent=name;$('pFlag').innerHTML=flag(k,'lg');$('pNom2').textContent=name;$('pIntro').textContent=d.intro;
    $('pVoiesT').textContent=tr(d.seul?'pays.publish':'pays.voies');
    $('pVoies').innerHTML=d.voies.map(v=>`<div class="tile"><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></div>`).join('');
    $('pOpps').innerHTML=sortC(OPPS.filter(o=>o.p.includes(d.n))).map(card).join('');
    $('pLien').href=H.pays[k].lien[1];$('pLien').textContent=d.lien[0];
    $('pContact').href='contact.html#'+k;$('pContact').textContent=tr(d.seul?'common.ask':'common.help');
    $('pOther').innerHTML=Object.keys(H.pays).filter(x=>x!==k).map(x=>`<a class="chip" style="display:inline-flex;align-items:center;gap:8px;text-decoration:none" href="pays.html#${x}">${flag(x,'xs')}${esc(cn(H.pays[x].n))}</a>`).join('');
    scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
}

if(page==='opportunites'){
  const cnt=k=>k==='stages'?H.opps.filter(o=>o.t==='Stage').length:H.opps.filter(o=>o.t!=='Stage'&&o.niv.includes(H.niveaux[k].n)).length;
  $('lvlList').innerHTML=Object.keys(H.niveaux).map(k=>`<a class="tile" href="niveau.html#${k}"><h3>${esc(lv(H.niveaux[k].n))}</h3><p>${esc(NI(k))}</p><span class="go">${esc(tr('common.count',{n:cnt(k)}))}</span></a>`).join('');
  $('togoList').innerHTML=sortC(OPPS.filter(o=>o.c!=='tous')).map(card).join('');
  addEventListener('claude:export',e=>e.detail.setRows('#togoList',OPPS.map(o=>({[tr('opp.brief')]:o.n,[tr('opp.type')]:ty(o.t),[tr('opp.country')]:o.p.map(cn).join(', '),[tr('opp.levels')]:o.niv.map(lv).join(', '),[tr('opp.public')]:CIB(o.c),Description:o.d,Lien:o.u}))));
}

if(page==='niveau'){
  let st={p:'all',c:'all',q:''};
  try{Object.assign(st,JSON.parse(localStorage.getItem('hm-n2')||'{}'))}catch(e){}
  const pays=['Canada','France','Belgique','Suisse','Russie'];
  $('paysF').insertAdjacentHTML('afterbegin',`<button class="chip" data-p="all">${esc(tr('common.allCountries'))}</button>`+pays.map(x=>`<button class="chip" data-p="${x}">${esc(cn(x))}</button>`).join('')+[['all','common.allPublic'],['togo','cib.togo'],['afrique','cib.afrique']].map(([k,t])=>`<button class="chip" data-c="${k}">${esc(tr(t))}</button>`).join(''));
  $('q').value=st.q||'';
  const sec=(t,arr)=>`<h2 style="margin-top:36px">${esc(tr('sec.'+t))} <span style="color:var(--mute);font-size:.6em">${arr.length}</span></h2>`+(arr.length?`<div class="opps" style="margin-top:16px">${arr.map(card).join('')}</div>`:`<div class="empty">${esc(tr('common.none'))}</div>`);
  const draw=()=>{
    const k0=(location.hash||'#licence').slice(1),key=H.niveaux[k0]?k0:'licence',Lv=H.niveaux[key];
    const name=key==='stages'?tr('sec.Stage'):tr('niv.title',{n:lv(Lv.n)});
    setTitle(key==='stages'?tr('sec.Stage'):lv(Lv.n));
    $('nNom').textContent=name;$('nIntro').textContent=NI(key);
    $('lvlTabs').innerHTML=Object.keys(H.niveaux).map(x=>`<a href="niveau.html#${x}"${x===key?' aria-current="page"':''}>${esc(lv(H.niveaux[x].n))}</a>`).join('');
    const f=OPPS.filter(o=>(key==='stages'?o.t==='Stage':o.t!=='Stage'&&o.niv.includes(Lv.n))&&(st.p==='all'||o.p.includes(st.p))&&(st.c==='all'||o.c===st.c)&&(o.n+' '+o.d).toLowerCase().includes((st.q||'').toLowerCase()));
    $('nList').innerHTML=key==='stages'?sec('Stage',sortC(f)):sec('Bourse',sortC(f.filter(o=>o.t==='Bourse')))+sec('Conférence',sortC(f.filter(o=>o.t==='Conférence')));
    document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.p));
    document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===st.c));
    try{localStorage.setItem('hm-n2',JSON.stringify(st))}catch(e){}
  };
  $('paysF').addEventListener('click',e=>{const b=e.target.closest('[data-p],[data-c]');if(!b)return;if(b.dataset.p)st.p=b.dataset.p;else st.c=b.dataset.c;draw()});
  $('q').addEventListener('input',()=>{st.q=$('q').value;draw()});
  addEventListener('hashchange',()=>{draw();scrollTo(0,0)});draw();
}

if(page==='opportunite'){
  const show=()=>{
    const id=location.hash.slice(1),o=OPPS.find(x=>x.id===id)||OPPS[0];
    setTitle(o.n);
    $('oNom').textContent=o.n;$('oDesc').textContent=o.d;$('oBan').innerHTML=banner(o,true);
    $('oType').textContent=ty(o.t);$('oPays').textContent=o.p.map(cn).join(', ');$('oPour').textContent=CIB(o.c);
    $('oNiv').innerHTML=o.niv.map(n=>`<a href="niveau.html#${nk(n)}" style="color:var(--coral)">${esc(lv(n))}</a>`).join(', ');
    $('oLien').href=o.u;
    $('oPaysLien').innerHTML=o.p.map(p=>`<a href="pays.html#${nk(p)}" style="color:var(--coral);font-weight:600">${esc(tr('opp.about',{p:cn(p)}))}</a>`).join('<br>');
    $('oContact').href='contact.html#'+o.id;
    $('oMore').innerHTML=sortC(OPPS.filter(x=>x.id!==o.id&&x.t===o.t&&x.niv.some(n=>o.niv.includes(n)))).slice(0,3).map(card).join('');
    scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
}

if(page==='entree-express'){
  const S=X.steps||H.steps,Pg=X.progs||H.progs;
  $('eeSteps').innerHTML=S.map((s,i)=>`<li><b>${i+1}</b><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('');
  $('eeProgs').innerHTML=Pg.map(p=>`<div class="prog"><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join('');
}

if(page==='services'){
  const V=H.svc.map((v,i)=>X.svc&&X.svc[i]?[X.svc[i][0],X.svc[i][1],v[2]]:v);
  $('svcList').innerHTML=V.map(v=>`<a href="${v[2]}" style="text-decoration:none"><div style="height:100%"><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></div></a>`).join('');
}

if(page==='contact'){
  const k=location.hash.slice(1),o=OPPS.find(x=>x.id===k),pk=H.pays[k]||(o&&H.pays[nk(o.p[0])]);
  if(pk)$('pays').value=pk.n;
  if(k==='entree-express')$('projet').value='Entrée express';
  if(o){$('projet').value=o.t==='Bourse'?'Bourse d\'études':o.t;$('niveau').value=o.niv[0];if(!$('msg').value)$('msg').value=tr('m.interest',{n:o.n})+'\n';}
  const ok=$('ok'),okT=$('okTxt');
  const sel=i=>$(i).selectedOptions[0].textContent;
  $('f').addEventListener('submit',e=>{
    e.preventDefault();
    const g=i=>$(i).value.trim();
    okT.textContent=`${tr('m.hello')}\n\n${tr('m.iam',{nom:g('nom'),mail:g('mail')})}\n${tr('m.res')} : ${g('res')}\n${tr('m.level')} : ${sel('niveau')}\n${tr('m.country')} : ${sel('pays')}\n${tr('m.project')} : ${sel('projet')}\n\n${g('msg')}`;
    ok.style.display='block';
  });
  $('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(okT.textContent);e.target.textContent=tr('f.copied')}catch(err){e.target.textContent=tr('f.copyFail')}});
}
};

if(L==='fr'||(window.HM_LANG&&window.HM_LANG[L]))boot();
else{const s=document.createElement('script');s.src='lang/'+L+'.js';s.onload=boot;s.onerror=()=>{L='fr';boot()};document.head.appendChild(s)}
}
