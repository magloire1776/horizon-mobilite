{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i),H=window.HM,page=document.body.dataset.page;
const slug=p=>p.toLowerCase();
const CIB={togo:'Spécial Togo',afrique:'Pour l\'Afrique',tous:'Toutes nationalités'},ORD={togo:0,afrique:1,tous:2};
const nk=n=>n.toLowerCase();
const sortC=a=>a.slice().sort((x,y)=>ORD[x.c]-ORD[y.c]);
const card=o=>`<a class="opp" href="opportunite.html#${o.id}"><div class="meta"><span class="t">${esc(o.t)}</span><span class="c-${o.c}">${CIB[o.c]}</span><span>${o.p.map(esc).join(' · ')}</span></div><h3>${esc(o.n)}</h3><p>${o.niv.map(esc).join(', ')}</p><span class="go">Voir la fiche</span></a>`;

if(page==='destinations'){
  $('destList').innerHTML=Object.entries(H.pays).map(([k,d])=>`<a class="tile" href="pays.html#${k}"><span class="tag" style="color:var(--coral);font-weight:600;font-size:14px">${d.t}</span><h3>${d.n}</h3><p>${d.intro}</p><span class="go">Découvrir</span></a>`).join('');
}

if(page==='pays'){
  const show=()=>{
    const k=(location.hash||'#canada').slice(1),d=H.pays[k]||H.pays.canada;
    document.title=d.n+' – Horizon Mobilité';
    $('pNom').textContent=d.n;$('pIntro').textContent=d.intro;
    $('pVoies').innerHTML=d.voies.map(v=>`<div class="tile"><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
    const os=sortC(H.opps.filter(o=>o.p.includes(d.n)));
    $('pOpps').innerHTML=os.map(card).join('');
    $('pLien').href=d.lien[1];$('pLien').textContent=d.lien[0];
    $('pContact').href='contact.html#'+k;$('pContact').textContent=d.seul?'Poser une question':'Être accompagné';$('pVoiesT').textContent=d.seul?'Ce que nous publions':'Les voies d\'entrée';
    $('pOther').innerHTML=Object.entries(H.pays).filter(([x])=>x!==k).map(([x,o])=>`<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="pays.html#${x}">${o.n}</a>`).join('');
    scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
}

if(page==='opportunites'){
  const cnt=k=>k==='stages'?H.opps.filter(o=>o.t==='Stage').length:H.opps.filter(o=>o.t!=='Stage'&&o.niv.includes(H.niveaux[k].n)).length;
  $('lvlList').innerHTML=Object.entries(H.niveaux).map(([k,v])=>`<a class="tile" href="niveau.html#${k}"><h3>${v.n}</h3><p>${v.intro}</p><span class="go">${cnt(k)} opportunités</span></a>`).join('');
  $('togoList').innerHTML=sortC(H.opps.filter(o=>o.c!=='tous')).map(card).join('');
  addEventListener('claude:export',e=>e.detail.setRows('#togoList',H.opps.map(o=>({Opportunité:o.n,Type:o.t,Pays:o.p.join(', '),Niveaux:o.niv.join(', '),Public:CIB[o.c],Description:o.d,Lien:o.u}))));
}

if(page==='niveau'){
  let st={p:'Tous pays',c:'all',q:''};
  try{Object.assign(st,JSON.parse(localStorage.getItem('hm-n')||'{}'))}catch(e){}
  const pays=['Tous pays','Canada','France','Belgique','Suisse','Russie'],cib=[['all','Tous les publics'],['togo','Spécial Togo'],['afrique','Pour l\'Afrique']];
  $('paysF').insertAdjacentHTML('afterbegin',pays.map(x=>`<button class="chip" data-p="${x}">${x}</button>`).join('')+cib.map(([k,t])=>`<button class="chip" data-c="${k}">${t}</button>`).join(''));
  $('q').value=st.q||'';
  const sec=(title,arr)=>`<h2 style="margin-top:36px">${title} <span style="color:var(--mute);font-size:.6em">${arr.length}</span></h2>`+(arr.length?`<div class="opps" style="margin-top:16px">${arr.map(card).join('')}</div>`:'<div class="empty">Rien pour ce filtre pour le moment.</div>');
  const draw=()=>{
    const k=(location.hash||'#licence').slice(1),L=H.niveaux[k]||H.niveaux.licence,key=H.niveaux[k]?k:'licence';
    document.title=L.n+' – Horizon Mobilité';
    $('nNom').textContent=key==='stages'?'Stages':'Bourses et conférences – '+L.n;$('nIntro').textContent=L.intro;
    $('lvlTabs').innerHTML=Object.entries(H.niveaux).map(([x,v])=>`<a href="niveau.html#${x}"${x===key?' aria-current="page"':''}>${v.n}</a>`).join('');
    const f=H.opps.filter(o=>(key==='stages'?o.t==='Stage':o.t!=='Stage'&&o.niv.includes(L.n))&&(st.p==='Tous pays'||o.p.includes(st.p))&&(st.c==='all'||o.c===st.c)&&(o.n+' '+o.d).toLowerCase().includes((st.q||'').toLowerCase()));
    $('nList').innerHTML=key==='stages'?sec('Stages',sortC(f)):sec('Bourses',sortC(f.filter(o=>o.t==='Bourse')))+sec('Conférences',sortC(f.filter(o=>o.t==='Conférence')));
    document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.p));
    document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===st.c));
    try{localStorage.setItem('hm-n',JSON.stringify(st))}catch(e){}
  };
  $('paysF').addEventListener('click',e=>{const b=e.target.closest('[data-p],[data-c]');if(!b)return;if(b.dataset.p)st.p=b.dataset.p;else st.c=b.dataset.c;draw()});
  $('q').addEventListener('input',()=>{st.q=$('q').value;draw()});
  addEventListener('hashchange',()=>{draw();scrollTo(0,0)});draw();
}

if(page==='opportunite'){
  const show=()=>{
    const id=location.hash.slice(1),o=H.opps.find(x=>x.id===id)||H.opps[0];
    document.title=o.n+' – Horizon Mobilité';
    $('oNom').textContent=o.n;$('oDesc').textContent=o.d;
    $('oType').textContent=o.t;$('oPays').textContent=o.p.join(', ');$('oPour').textContent=CIB[o.c];
    $('oNiv').innerHTML=o.niv.map(n=>`<a href="niveau.html#${nk(n)}" style="color:var(--coral)">${esc(n)}</a>`).join(', ');
    $('oLien').href=o.u;
    $('oPaysLien').innerHTML=o.p.map(p=>`<a href="pays.html#${nk(p)}" style="color:var(--coral);font-weight:600">Tout sur ${esc(p)}</a>`).join('<br>');
    $('oContact').href='contact.html#'+o.id;
    $('oMore').innerHTML=sortC(H.opps.filter(x=>x.id!==o.id&&x.t===o.t&&x.niv.some(n=>o.niv.includes(n)))).slice(0,3).map(card).join('');
    scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
}

if(page==='contact'){
  const k=location.hash.slice(1),o=H.opps.find(x=>x.id===k),pk=H.pays[k]||(o&&H.pays[nk(o.p[0])]);
  if(pk)$('pays').value=pk.n;
  if(k==='entree-express')$('projet').value='Entrée express';
  if(o){$('projet').value=o.t==='Bourse'?'Bourse d\'études':o.t;if($('niveau'))$('niveau').value=o.niv[0];if(!$('msg').value)$('msg').value='Je suis intéressé(e) par : '+o.n+'.\n';}
  const ok=$('ok'),okT=$('okTxt');
  $('f').addEventListener('submit',e=>{
    e.preventDefault();
    const g=i=>$(i).value.trim();
    okT.textContent=`Bonjour Horizon Mobilité,\n\nJe m'appelle ${g('nom')} (${g('mail')}).\nPays de résidence : ${g('res')}\nNiveau : ${g('niveau')}\nPays visé : ${g('pays')}\nProjet : ${g('projet')}\n\n${g('msg')}`;
    ok.style.display='block';
  });
  $('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(okT.textContent);e.target.textContent='Copié'}catch(err){e.target.textContent='Sélectionnez le texte pour copier'}});
}
}
