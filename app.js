'use strict';
// Quiz des capitales. Changer la version ici ET dans sw.js.
const VERSION='1.1.0';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const COL=['#e8412c','#1f7fd6','#17a673','#b04be0','#ff8a1f','#14b8c4','#f0559a','#8a6a45'];
const by=Object.fromEntries(PAYS.map(p=>[p.id,p]));
for(const [id,x] of PAYS_EN)by[id].en=x;
for(const p of PAYS)p.fr={nom:p.nom,cap:p.cap,de:p.de,pieges:p.pieges,note:p.note};
let lang='fr',T=TEXTES.fr;
const L=id=>by[id][lang]; // noms du pays dans la langue choisie
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('capitales.'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('capitales.'+k,JSON.stringify(v))}catch{}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const flag=id=>{const m=new Image;m.alt='';m.src='data:image/svg+xml,'+encodeURIComponent(FLAGS[id]);return m};

let sure=0,records={},cfg={players:[{n:'',l:1},{n:'',l:1}],level:1,n:10,dir:'cap',t:0},game=null,seen=[],tick=0,left=0;
const name=i=>game.p[i].n;

/* ---------- Réglages ---------- */
const radios=(box,key,list)=>{$(box).innerHTML=list.map(([v,h])=>`<label><input type="radio" name="${key}" id="${key}-${v}" value="${v}"><span>${h}</span></label>`).join('');
  $(box).onchange=e=>{cfg[key]=isNaN(e.target.value)?e.target.value:+e.target.value;if(key==='mode'){if(solo()&&cfg.level===4)cfg.level=cfg.players[0].l;if(!solo()&&cfg.players.length<2)cfg.players.push({n:'',l:1})}
    keep();if(key==='mode'||key==='n')niveaux();if(key==='mode'||key==='level')players()}};
const cnt=l=>PAYS.filter(p=>p.l===l).length;
function reglages(){
  radios('s-mode','mode',[['solo',T.mseul],['multi',T.mmulti]]);
  radios('s-n','n',[[5,'5'],[10,'10'],[15,'15']]);
  radios('s-dir','dir',[['cap',T.dcap],['pays',T.dpays],['mix',T.dmix]]);
  radios('s-t','t',[[0,T.libre],[20,'20 s'],[10,'10 s']]);
  for(const k of['mode','n','dir','t'])$(k+'-'+cfg[k]).checked=true;
  niveaux();players();
}
// niveaux, avec en solo le record pour le nombre de questions choisi
function niveaux(){
  const rec=l=>{const r=solo()&&records[l+'-'+cfg.n];return r?`<small class="rc">${esc(T.carteRec(r.s,cfg.n,r.q))}</small>`:''};
  radios('levels','level',(solo()?[1,2,3]:[1,2,3,4]).map(l=>[l,`<b>${T.niv[l]}</b><small>${T.desc[l](cnt(l))}</small>${rec(l)}`]));
  $('level-'+cfg.level).checked=true;$('c1').textContent=solo()?T.nbqs:T.nbq;
}
const solo=()=>cfg.mode==='solo',participants=()=>solo()?cfg.players.slice(0,1):cfg.players;
function players(){
  $('players').innerHTML=participants().map((p,i)=>`<div class="pl"><span class="dot" style="background:${COL[i]}"></span><input id="nom-${i}" data-i="${i}" maxlength="16" autocomplete="off" placeholder="${solo()?T.prenom:T.joueur+' '+(i+1)}" aria-label="${solo()?T.prenom:T.nomde(i+1)}" value="${esc(p.n)}">${cfg.level===4?`<select id="niv-${i}" data-i="${i}" aria-label="${T.nivde(i+1)}">${[1,2,3].map(l=>`<option value="${l}"${p.l===l?' selected':''}>${T.niv[l]}</option>`).join('')}</select>`:''}${!solo()&&cfg.players.length>2?`<button type="button" data-x="${i}" aria-label="${T.retirer(i+1)}">×</button>`:''}</div>`).join('');
  $('add').hidden=solo()||cfg.players.length>7;
}
$('players').oninput=e=>{const p=cfg.players[e.target.dataset.i];if(e.target.tagName==='SELECT')p.l=+e.target.value;else p.n=e.target.value;keep()};
$('players').onclick=e=>{const x=e.target.dataset.x;if(x!=null){cfg.players.splice(x,1);keep();players()}};
$('add').onclick=()=>{cfg.players.push({n:'',l:1});keep();players();$('nom-'+(cfg.players.length-1)).focus()};
function keep(){save('reglages',cfg);save('partie',game);save('vus',seen)}
$('form').onsubmit=e=>{e.preventDefault();start()};

/* ---------- Tirage ---------- */
function start(){
  const p=participants().map((x,i)=>({n:x.n.trim()||(solo()?T.ensolo:T.joueur+' '+(i+1)),anon:!x.n.trim(),l:cfg.level===4?x.l:cfg.level})),bag={},qs=[];
  const draw=l=>{
    if(!bag[l]?.length){let pool=PAYS.filter(c=>c.l===l).map(c=>c.id);
      const fresh=pool.filter(c=>!seen.includes(c));
      if(!fresh.length)seen=seen.filter(c=>!pool.includes(c));
      // les pays pas encore vus sortent en premier
      bag[l]=fresh.length?[...mix(pool.filter(c=>!fresh.includes(c))),...mix(fresh)]:mix(pool)}
    return bag[l].pop()};
  for(let r=0;r<cfg.n;r++)p.forEach((x,i)=>{
    const id=draw(x.l),dir=cfg.dir==='mix'?(Math.random()<.5?'cap':'pays'):cfg.dir;qs.push({id,p:i,dir,o:options(by[id],x.l,dir)})});
  game={p,qs,d:Date.now(),i:0,a:[],n:cfg.n,t:cfg.t};keep();show();
}
// une option est un code pays (« AU ») ou une ville piège (« AU#1 ») : la partie ne dépend pas de la langue
function options(c,l,dir){
  const out=new Set([c.id]);
  if(dir==='cap'&&l>1)mix(c.pieges.map((_,i)=>c.id+'#'+i)).slice(0,l-1).forEach(x=>out.add(x));
  const pool=mix(PAYS.filter(x=>x!==c&&(l===1?x.l===1:x.k===c.k&&(l===3||x.l<3))));
  for(const x of [...pool,...mix(PAYS)]){if(out.size>3)break;out.add(x.id)}
  return mix(out);
}
const nomOption=(o,dir)=>{const [id,p]=o.split('#');return p?L(id).pieges[p]:dir==='cap'?L(id).cap:L(id).nom};

/* ---------- Partie ---------- */
const score=i=>game.a.filter((a,k)=>a.ok&&game.qs[k].p===i).length;
function show(){
  clearInterval(tick);
  const over=game&&game.i>=game.qs.length;
  $('home').hidden=!!game;$('play').hidden=!game||over;$('end').hidden=!over;
  if(!game)reglages();
  else if(over)finish();else question();
}
// ce que désigne vraiment la mauvaise réponse choisie
function erreur(q,o){
  if(q.dir==='pays')return T.errpays(L(o));
  return o.includes('#')?T.errpiege(nomOption(o,'cap')):T.errcap(L(o));
}
function question(){
  if(!sure)$('quit').textContent=T.arreter;
  const q=game.qs[game.i],c=L(q.id),a=game.a[game.i],solo=game.p.length<2,cap=q.dir==='cap';
  $('pdot').style.background=COL[q.p];
  $('who').textContent=solo?name(0):T.atoi(name(q.p));
  $('chips').innerHTML=game.p.map((p,i)=>`<span class="${i===q.p?'on':''}"><i style="background:${COL[i]}"></i>${solo?T.score:esc(p.n)}${T.dp}${score(i)}</span>`).join('')+`<span style="margin-inline-start:auto">${T.qsur(Math.floor(game.i/game.p.length)+1,game.n)}</span>`;
  $('flag').replaceChildren(cap||a?flag(q.id):'?');
  $('sign').textContent=!cap||a?c.cap:'?';
  $('ask').textContent=cap?T.qcap(c):T.qpays(c);
  $('opts').innerHTML=q.o.map((o,i)=>{const s=!a?'':o===q.id?'ok':a.o===i?'ko':'no';return `<button type="button" data-i="${i}" class="${s}"${a?' disabled':''}><b>${'ABCD'[i]}</b>${esc(nomOption(o,q.dir))}${s==='ok'?`<em>${T.bonne}</em>`:s==='ko'?`<em>${T.rate}</em>`:''}</button>`}).join('');
  $('say').innerHTML=!a?'':`<p class="big">${a.ok?T.bravo:a.o<0?T.fini:T.rateex}</p><p>${esc(T.est(c))} ${esc(c.note)}</p>${a.ok||a.o<0?'':`<p class="faux">${esc(erreur(q,q.o[a.o]))}</p>`}`;
  const nx=$('next'),nq=game.qs[game.i+1];$('duo').hidden=!a;
  nx.textContent=!nq?T.resultat:solo?T.suivante:T.tour(name(nq.p));
  const bar=$('bar');bar.style.visibility=game.t?'visible':'hidden';bar.firstChild.style.width='100%';
  if(a){if(game.t)bar.firstChild.style.width='0';nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest',behavior:'smooth'})}
  else{scrollTo(0,0);$('ask').focus({preventScroll:true});
    if(game.t){left=game.t*1000;let last=Date.now();
      tick=setInterval(()=>{const now=Date.now();if(!document.hidden)left-=Math.min(now-last,500);last=now;bar.firstChild.style.width=Math.max(0,left/game.t/10)+'%';if(left<=0)answer(-1)},100)}}
}
function answer(i){
  if(!game||game.a[game.i])return;
  const q=game.qs[game.i],ok=i>=0&&q.o[i]===q.id;
  game.a[game.i]={o:i,ok};if(!seen.includes(q.id))seen.push(q.id);keep();show();
}
$('opts').onclick=e=>{const b=e.target.closest('button');if(b)answer(+b.dataset.i)};
$('next').onclick=()=>{game.i++;if(game.i>=game.qs.length)record();keep();show()};
// en solo : un record par niveau et par nombre de questions, gardé sur ce téléphone
function record(){
  if(game.p.length>1)return;
  const k=game.p[0].l+'-'+game.n,s=score(0),r=records[k];
  if(s&&(!r||s>r.s)){records[k]={s,q:game.p[0].anon?'':game.p[0].n};save('records',records);game.rec={etat:'nouveau'}}
  else if(r)game.rec=r.s===s?{etat:'egale'}:{etat:'battre',...r};
}
$('quit').onclick=()=>{ // deux appuis pour arrêter
  if(sure){clearTimeout(sure);sure=0;$('quit').textContent=T.arreter;game=null;keep();show();scrollTo(0,0)}
  else{$('quit').textContent=T.sur;sure=setTimeout(()=>{sure=0;$('quit').textContent=T.arreter},3000)}};
addEventListener('keydown',e=>{if($('play').hidden||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const k=Math.max('abcd'.indexOf(e.key.toLowerCase()),'1234'.indexOf(e.key));if(k>=0)answer(k)});

/* ---------- Résultat ---------- */
const classement=()=>game.p.map((p,i)=>({...p,i,s:score(i)})).sort((a,b)=>b.s-a.s);
// tous les pays de la partie, sans doublon : d'abord ceux qu'au moins un joueur a ratés
function bilan(){
  const tous=[...new Set(game.qs.map(q=>q.id))],rates=new Set(game.qs.filter((q,k)=>!game.a[k]?.ok).map(q=>q.id));
  return {rates:tous.filter(i=>rates.has(i)),ok:tous.filter(i=>!rates.has(i)),n:tous.length};
}
function finish(){
  const r=classement(),top=r.filter(x=>x.s===r[0].s),solo=r.length<2,pct=r[0].s/game.n;
  $('ttl').textContent=solo?T.sur_(r[0].s,game.n):!r[0].s?T.personne:top.length>1?T.egalite:T.gagne(r[0].n);
  $('sub').textContent=solo?T.solo[pct===1?0:pct>=.7?1:pct>=.4?2:3]:!r[0].s?T.zero:top.length>1?T.ensemble(new Intl.ListFormat(lang).format(top.map(x=>x.n))):T.avec(r[0].s,game.n);
  const mixed=new Set(r.map(x=>x.l)).size>1,rc=solo&&game.rec;
  $('rec').hidden=!rc;if(rc){$('rec').className=rc.etat==='battre'?'rec calme':'rec';$('rec').textContent=rc.etat==='battre'?T.battre(rc.s,game.n,rc.q):T[rc.etat]}
  $('rank').innerHTML=r.map(x=>`<div class="rk"><div><span>${solo?'':r.filter(y=>y.s>x.s).length+1+'. '}${esc(solo&&x.anon?T.score:x.n)}${mixed?` (${T.niv[x.l].toLowerCase()})`:''}</span><span class="big">${x.s}</span></div><div class="tr"><i style="width:${x.s/game.n*100}%;background:${COL[x.i]};${x.s?'':'min-width:0'}"></i></div></div>`).join('');
  const b=bilan();$('revt').textContent=T.liste(b.n);
  const bloc=(titre,ids)=>{if(!ids.length)return[];const h=document.createElement('h3'),u=document.createElement('ul');h.textContent=titre;
    u.append(...ids.map(id=>{const li=document.createElement('li'),d=document.createElement('div'),s=document.createElement('b'),v=document.createElement('button');
      s.textContent=L(id).cap;d.append(s,L(id).nom);v.type='button';v.textContent=T.carte;v.setAttribute('aria-label',T.voirpays(L(id).nom));v.onclick=()=>carte(id);li.append(flag(id),d,v);return li}));return [h,u]};
  $('lst').replaceChildren(...bloc(T.revoir,b.rates),...bloc(T.trouves,b.ok));
  $('sh').hidden=!navigator.share;partage();
  scrollTo(0,0);$('ttl').focus({preventScroll:true});
}

/* ---------- Partage de la liste ---------- */
const emoji=id=>String.fromCodePoint(...[...id].map(c=>c.charCodeAt(0)+127397));
const adresse=()=>location.origin+location.pathname.replace(/index\.html$/,'');
function texte(drapeaux){
  const b=bilan(),lig=id=>(drapeaux?emoji(id)+' ':'- ')+L(id).nom+T.dp+L(id).cap,out=[T.titre+', '+new Date(game.d||Date.now()).toLocaleDateString(lang==='fr'?'fr-FR':'en-GB',{day:'numeric',month:'long',year:'numeric'})];
  if($('avec').checked)out.push(classement().map(x=>`${x.anon&&game.p.length<2?T.score:x.n} ${x.s}/${game.n}`).join(', '));
  if(b.rates.length)out.push('',T.revoir+T.dp.trimEnd(),...b.rates.map(lig));
  if(b.ok.length)out.push('',T.trouves+T.dp.trimEnd(),...b.ok.map(lig));
  return out.join('\n')+'\n\n'+T.jouer+T.dp+adresse();
}
function partage(){ // les liens directs servent aussi quand le partage du téléphone n'existe pas
  $('wa').href='https://wa.me/?text='+encodeURIComponent(texte(true));
  $('sms').href='sms:?&body='+encodeURIComponent(texte(false));
}
$('avec').onchange=()=>{partage();save('scores',$('avec').checked)};
$('avec').checked=load('scores',true);
$('sh').onclick=async()=>{try{await navigator.share({title:T.titre,text:texte(true)})}catch(e){if(e.name!=='AbortError')copier()}};
const copier=async()=>{let ok=true;try{await navigator.clipboard.writeText(texte(true))}catch{ok=false}
  $('cp').textContent=ok?T.copie:T.echec;setTimeout(()=>$('cp').textContent=T.copier,2500)};
$('cp').onclick=copier;
$('again').onclick=start;
$('cfg').onclick=()=>{game=null;keep();show();scrollTo(0,0)};

/* ---------- Carte : un globe qui tourne puis zoome sur le pays ---------- */
const RAD=Math.PI/180;
const cv=$('globe'),cx=cv.getContext('2d'),V={x:10,y:35,k:200};
let W=0,H=0,cur=null,geo=null,col={},anim=0,due=0,monde=false;
const k0=()=>Math.min(W,H)*.46;
const ready=document.readyState==='complete'?Promise.resolve():new Promise(r=>addEventListener('load',r));
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
function cible(){const [x,y,r]=VUES[cur.id],a=Math.min(75,Math.max(r*1.35,cur.k==='O'?15:7));return {x,y,k:Math.max(k0(),.46*Math.min(W,H)/Math.sin(a*RAD))}}
async function carte(id){
  cur=by[id];$('mt').textContent=L(id).cap;$('ms').textContent=L(id).nom+', '+T.zone[cur.k];$('mf').replaceChildren(flag(id));
  $('map').showModal();$('mc').focus();
  await ready;
  if(typeof CARTE==='undefined'||!window.d3||!window.topojson){$('ms').textContent=T.nocarte;return}
  geo??=topojson.feature(CARTE,CARTE.objects.pays).features;
  const s=document.createElement('i');$('map').append(s);
  for(const c of['sea','land','red','ink','near','sky']){s.style.color=`var(--${c})`;col[c]=getComputedStyle(s).color}s.remove();
  size();V.k=k0();vers(cible(),2000);bouton(false);
}
function bouton(m){monde=m;$('mw').textContent=m?T.pays:T.monde}
function vers(b,ms){
  cancelAnimationFrame(anim);const a={...V},go=d3.geoInterpolate([a.x,a.y],[b.x,b.y]),e=t=>t<=0?0:t>=1?1:t<.5?4*t**3:1-(2-2*t)**3/2;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){Object.assign(V,b);return draw()}
  let t0=0;const zoomIn=b.k>a.k;
  const step=n=>{t0||=n;const t=Math.min(1,(n-t0)/ms);[V.x,V.y]=go(e(zoomIn?t/.65:t));V.k=a.k*(b.k/a.k)**e(zoomIn?(t-.25)/.75:t);draw();if(t<1)anim=requestAnimationFrame(step)};
  anim=requestAnimationFrame(step);
}
const redraw=()=>{if(!due)due=requestAnimationFrame(()=>{due=0;draw()})};
function draw(){
  if(!geo||!cur||!W)return;
  const p=d3.geoOrthographic().rotate([-V.x,-V.y]).translate([W/2,H/2]).scale(V.k).clipAngle(90).clipExtent([[-6,-6],[W+6,H+6]]),path=d3.geoPath(p,cx);
  const shape=(g,f,s,w)=>{cx.beginPath();path(g);if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=w;cx.stroke()}};
  cx.clearRect(0,0,W,H);cx.lineJoin='round';
  shape({type:'Sphere'},col.sea,col.near,3);
  shape({type:'FeatureCollection',features:geo.filter(f=>f.id!==cur.id)},col.land,col.near,.7);
  const moi=geo.find(f=>f.id===cur.id);if(moi)shape(moi,col.red,col.near,1.4);
  const [,,r,lon,lat]=VUES[cur.id],[x,y]=p([lon,lat]),vis=(a,b)=>d3.geoDistance([a,b],[V.x,V.y])<1.45,boxes=[];
  const free=b=>boxes.every(o=>b[0]>o[2]||b[2]<o[0]||b[1]>o[3]||b[3]<o[1]);
  if(vis(lon,lat)){
    if(V.k*Math.sin(r*RAD)<14){cx.beginPath();cx.arc(x,y,20,0,7);cx.strokeStyle=col.red;cx.lineWidth=4;cx.stroke()}
    cx.beginPath();cx.arc(x,y,6,0,7);cx.fillStyle='#fff';cx.fill();cx.strokeStyle='#1c1022';cx.lineWidth=3;cx.stroke();
    // panneau de ville au-dessus de la capitale
    cx.font='800 17px Figtree,system-ui,sans-serif';const w=cx.measureText(L(cur.id).cap).width+24,h=34,bx=Math.max(6,Math.min(W-w-6,x-w/2)),b=y-h-26<4?y+26:y-h-26;
    cx.beginPath();cx.roundRect?cx.roundRect(bx,b,w,h,7):cx.rect(bx,b,w,h);cx.fillStyle='#fff';cx.fill();cx.strokeStyle='#d3202a';cx.lineWidth=4;cx.stroke();
    cx.fillStyle='#1c1022';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(L(cur.id).cap,bx+w/2,b+h/2+1);
    boxes.push([bx-4,b-4,bx+w+4,b+h+4],[x-10,y-10,x+10,y+10]);
  }
  // noms des pays qui ont la place, le pays cherché d'abord
  cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=3;
  for(const c of [cur,...PAYS.filter(c=>c!==cur).sort((a,b)=>VUES[b.id][2]-VUES[a.id][2])]){
    const v=VUES[c.id],me=c===cur,px=V.k*Math.sin(Math.min(v[2],80)*RAD);if(px<16||!vis(v[0],v[1]))continue;
    const [a,b]=p([v[0],v[1]]);cx.font=me?'800 17px Figtree,system-ui,sans-serif':'600 13px Figtree,system-ui,sans-serif';
    const w=cx.measureText(L(c.id).nom).width/2+3;if(w>px*(me?1.1:.9)||a<w||a>W-w||b<9||b>H-9)continue;
    for(const dy of me?[0,24,-24,44]:[0]){const box=[a-w,b+dy-10,a+w,b+dy+10];if(!free(box))continue;boxes.push(box);
      cx.strokeStyle=me?col.red:col.land;cx.strokeText(L(c.id).nom,a,b+dy);cx.fillStyle=me?(col.red==='rgb(217, 52, 32)'?'#fff':'#150820'):col.ink;cx.fillText(L(c.id).nom,a,b+dy);break}
  }
}
const zoom=f=>{V.k=Math.max(k0()*.85,Math.min(k0()*40,V.k*f))},doigts=new Map;
$('see').onclick=()=>carte(game.qs[game.i].id);
$('mc').onclick=()=>$('map').close();
$('map').onclose=()=>{cancelAnimationFrame(anim);doigts.clear()};
$('mi').onclick=()=>{cancelAnimationFrame(anim);zoom(1.6);draw()};
$('mo').onclick=()=>{cancelAnimationFrame(anim);zoom(1/1.6);draw()};
$('mw').onclick=()=>{if(!geo)return;if(monde)vers(cible(),1600);else vers({x:V.x,y:V.y*.6,k:k0()},1100);bouton(!monde)};
cv.onpointerdown=e=>{cancelAnimationFrame(anim);cv.setPointerCapture(e.pointerId);doigts.set(e.pointerId,[e.clientX,e.clientY])};
cv.onpointermove=e=>{const o=doigts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],m=doigts.size;
  if(m===2){const q=[...doigts].find(d=>d[0]!==e.pointerId)[1],d=z=>Math.hypot(z[0]-q[0],z[1]-q[1]);zoom(d(n)/Math.max(1,d(o)))}
  V.y=Math.max(-85,Math.min(85,V.y+(n[1]-o[1])/V.k/RAD/m));V.x=(V.x-(n[0]-o[0])/V.k/RAD/m/Math.max(.3,Math.cos(V.y*RAD))+540)%360-180;
  doigts.set(e.pointerId,n);redraw()};
cv.onpointerup=cv.onpointercancel=e=>doigts.delete(e.pointerId);
cv.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(anim);zoom(Math.exp(-e.deltaY/400));redraw()},{passive:false});
const roGlobe=new ResizeObserver(()=>{if($('map').open&&geo){size();draw()}});roGlobe.observe(cv);

/* ---------- Langue ---------- */
function langue(l){
  lang=l;T=TEXTES[l];document.documentElement.lang=l;document.title=T.titre;save('langue',l);
  for(const e of document.querySelectorAll('[data-t]'))e.textContent=T[e.dataset.t];
  for(const e of document.querySelectorAll('[data-lang]'))e.setAttribute('aria-pressed',e.dataset.lang===l);
  $('manifest').href=l==='fr'?'manifest.webmanifest':'manifest-en.webmanifest';
  document.querySelector('[name=apple-mobile-web-app-title]').content=T.court;
  $('globe').setAttribute('aria-label',T.globe);$('mo').setAttribute('aria-label',T.dezoom);$('mi').setAttribute('aria-label',T.zoom);
  $('ver').textContent='Version '+VERSION+'.';
}
for(const e of document.querySelectorAll('[data-lang]'))e.onclick=()=>{langue(e.dataset.lang);show()};

/* ---------- Installation et usage hors connexion ---------- */
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
const installee=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
let invite=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e;$('inst').hidden=false});
addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=async()=>{if(invite){invite.prompt();await invite.userChoice;invite=null;$('inst').hidden=true}};
$('ios').hidden=installee||!(/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);

/* ---------- Démarrage, avec reprise de la partie en cours ---------- */
const vu=new URLSearchParams(location.search).get('lang');
langue([load('langue'),vu,navigator.language?.slice(0,2)].find(l=>TEXTES[l])||'en');
const bonne=g=>g&&Array.isArray(g.qs)&&g.qs.every(q=>by[q.id]&&q.o.every(o=>by[o.split('#')[0]]))?g:null;
records=load('records',{});cfg={...cfg,...load('reglages',{})};cfg.mode??=cfg.players.length<2?'solo':'multi';
if(solo()&&cfg.level===4)cfg.level=cfg.players[0].l;seen=load('vus',[]);game=bonne(load('partie',null));
show();
