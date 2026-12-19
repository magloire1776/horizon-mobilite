{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i),H=window.HM,page=document.body.dataset.page;
const slug=p=>p.toLowerCase();
const card=o=>`<a class="opp" href="opportunite.html#${o.id}"><div class="meta"><span class="t">${esc(o.t)}</span><span>${esc(o.p)}</span></div><h3>${esc(o.n)}</h3><p>${esc(o.niv)}</p><span class="go">Voir la fiche</span></a>`;

if(page==='destinations'){
  $('destList').innerHTML=Object.entries(H.pays).map(([k,d])=>`<a class="tile" href="pays.html#${k}"><span class="tag" style="color:var(--coral);font-weight:600;font-size:14px">${d.t}</span><h3>${d.n}</h3><p>${d.intro}</p><span class="go">Découvrir</span></a>`).join('');
}

if(page==='pays'){
  const show=()=>{
    const k=(location.hash||'#canada').slice(1),d=H.pays[k]||H.pays.canada;
    document.title=d.n+' – Horizon Mobilité';
    $('pNom').textContent=d.n;$('pIntro').textContent=d.intro;
    $('pVoies').innerHTML=d.voies.map(v=>`<div class="tile"><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
    const os=H.opps.filter(o=>o.p===d.n);
    $('pOpps').innerHTML=os.map(card).join('');
    $('pLien').href=d.lien[1];$('pLien').textContent=d.lien[0];
    $('pContact').href='contact.html#'+k;
    $('pOther').innerHTML=Object.entries(H.pays).filter(([x])=>x!==k).map(([x,o])=>`<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="pays.html#${x}">${o.n}</a>`).join('');
    scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
}

if(page==='opportunites'){
  const types=['Tout','Bourse','Conférence','Stage'],pays=['Tous pays','Canada','France','Belgique','Suisse'];
  let st={t:'Tout',p:'Tous pays',q:''};
  try{Object.assign(st,JSON.parse(localStorage.getItem('hm-f')||'{}'))}catch(e){}
  const tF=$('typeF'),pF=$('paysF'),q=$('q');
  tF.innerHTML=types.map(x=>`<button class="chip" data-t="${x}">${x==='Tout'?'Toutes les opportunités':x+'s'}</button>`).join('');
  pF.insertAdjacentHTML('afterbegin',pays.map(x=>`<button class="chip" data-p="${x}">${x}</button>`).join(''));
  q.value=st.q||'';
  const draw=()=>{
    const r=H.opps.filter(o=>(st.t==='Tout'||o.t===st.t)&&(st.p==='Tous pays'||o.p===st.p)&&(o.n+' '+o.d+' '+o.niv).toLowerCase().includes((st.q||'').toLowerCase()));
    $('oppList').innerHTML=r.length?r.map(card).join(''):'<div class="empty">Aucune opportunité pour ce filtre.</div>';
    document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===st.t));
    document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.p));
    try{localStorage.setItem('hm-f',JSON.stringify(st))}catch(e){}
  };
  tF.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){st.t=b.dataset.t;draw()}});
  pF.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){st.p=b.dataset.p;draw()}});
  q.addEventListener('input',()=>{st.q=q.value;draw()});
  draw();
  addEventListener('claude:export',e=>e.detail.setRows('#oppList',H.opps.map(o=>({Opportunité:o.n,Type:o.t,Pays:o.p,Niveau:o.niv,Description:o.d,Lien:o.u}))));
}

if(page==='opportunite'){
  const show=()=>{
    const id=location.hash.slice(1),o=H.opps.find(x=>x.id===id)||H.opps[0];
    document.title=o.n+' – Horizon Mobilité';
    $('oNom').textContent=o.n;$('oDesc').textContent=o.d;
    $('oType').textContent=o.t;$('oPays').textContent=o.p;$('oNiv').textContent=o.niv;
    $('oLien').href=o.u;$('oPaysLien').href='pays.html#'+slug(o.p);$('oPaysLien').textContent='Tout sur '+o.p;
    $('oContact').href='contact.html#'+o.id;
    $('oMore').innerHTML=H.opps.filter(x=>x.id!==o.id&&(x.t===o.t||x.p===o.p)).slice(0,3).map(card).join('');
    scrollTo(0,0);
  };
  addEventListener('hashchange',show);show();
}

if(page==='contact'){
  const k=location.hash.slice(1),o=H.opps.find(x=>x.id===k),pk=H.pays[k]||(o&&H.pays[slug(o.p)]);
  if(pk)$('pays').value=pk.n;
  if(k==='entree-express')$('projet').value='Entrée express';
  if(o){$('projet').value=o.t==='Bourse'?'Bourse d\'études':o.t;if(!$('msg').value)$('msg').value='Je suis intéressé(e) par : '+o.n+'.\n';}
  const ok=$('ok'),okT=$('okTxt');
  $('f').addEventListener('submit',e=>{
    e.preventDefault();
    const g=i=>$(i).value.trim();
    okT.textContent=`Bonjour Horizon Mobilité,\n\nJe m'appelle ${g('nom')} (${g('mail')}).\nPays de résidence : ${g('res')}\nPays visé : ${g('pays')}\nProjet : ${g('projet')}\n\n${g('msg')}`;
    ok.style.display='block';
  });
  $('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(okT.textContent);e.target.textContent='Copié'}catch(err){e.target.textContent='Sélectionnez le texte pour copier'}});
}
}
