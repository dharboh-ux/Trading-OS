const CATEGORIES = {
  "relasjoner": {label:"Relasjoner", icon:"heart", color:"rose"},
  "egenomsorg": {label:"Egenomsorg", icon:"sun", color:"amber"},
  "utvikling": {label:"Læring og utvikling", icon:"book", color:"blue"},
  "glede": {label:"Glede og balanse", icon:"spark", color:"mint"},
  "hverdag": {label:"Hverdagsvaner", icon:"leaf", color:"violet"}
};
const TIPS = [
  ["relasjoner","Gi et konkret kompliment","Fortell noen hva du setter pris på ved dem. Et konkret eksempel gjør det lettere å kjenne at du mener det.","Send en melding til noen du liker med én ting du setter pris på ved dem."],
  ["relasjoner","Følg opp det folk forteller","Når du husker en liten detalj fra en samtale, viser du interesse. Spør hvordan det gikk med noe de gruet eller gledet seg til.","Spør en venn hvordan det gikk med noe de nevnte sist."],
  ["relasjoner","Ta initiativ til en avtale","Mange ønsker å bli invitert, men venter selv på at noen andre skal spørre. En enkel invitasjon kan åpne døra for mer kontakt.","Inviter noen på en kort gåtur eller en kaffe."],
  ["relasjoner","Lytt ferdig","Når noen deler noe, kan det hjelpe å gi dem tid til å snakke ferdig. Spør om de ønsker råd hvis du er usikker.","I neste samtale, still ett oppfølgingsspørsmål før du deler din egen historie."],
  ["relasjoner","Takk for det lille","En tydelig takk kan gjøre en vanlig handling hyggeligere for begge. Legg merke til hjelpen du ellers tar for gitt.","Takk noen for noe lite de har gjort i dag."],
  ["relasjoner","Gjør noe omsorgsfullt","Små handlinger kan vise omtanke når de passer med det personen faktisk trenger. Spør gjerne hva som ville hjulpet.","Gjør en liten tjeneste for kjæresten din eller en annen du er glad i."],
  ["egenomsorg","Gi deg selv en rolig start","En kort stund uten varsler kan gi deg plass til å kjenne etter hvordan du har det før dagen blir travel.","Bruk de første fem minuttene etter at du står opp uten å åpne sosiale medier."],
  ["egenomsorg","Ta en pause før du svarer","Når følelsene er sterke, kan et lite opphold gjøre det enklere å velge ordene dine.","Ta tre rolige pust før du svarer i en vanskelig samtale."],
  ["egenomsorg","Sjekk de grunnleggende behovene","Sult, lite søvn og en travel dag kan påvirke hvordan du har det. Sjekk hva du trenger før du presser deg videre.","Spør deg selv om du trenger mat, vann, hvile eller litt frisk luft."],
  ["egenomsorg","Snakk vennlig til deg selv","Legg merke til hvordan du snakker til deg selv når noe går galt. Prøv å bruke samme tone som du ville brukt med en god venn.","Skriv om én selvkritisk tanke til en vennligere og realistisk setning."],
  ["egenomsorg","Sett en enkel grense","Du kan si nei på en varm og tydelig måte. Det gir andre bedre mulighet til å forstå hva du har kapasitet til.","Øv på setningen «Det passer ikke for meg i dag, men takk for at du spurte»."],
  ["egenomsorg","Gi søvnen plass","En noenlunde fast døgnrytme og en rolig avslutning på dagen kan støtte søvnen. Velg én endring som er lett å holde.","Bestem når du vil begynne å roe ned i kveld."],
  ["utvikling","Lær én liten ting","Et lite tema er lettere å gå i dybden på. Prøv å forklare det med egne ord etterpå for å oppdage hva du fortsatt lurer på.","Les om ett tema i ti minutter og forklar det høyt for deg selv."],
  ["utvikling","Still et nysgjerrig spørsmål","Når du spør hvordan eller hvorfor noe fungerer, får du en mulighet til å forstå mer og lære fra andre.","Still noen et spørsmål om noe de kan godt."],
  ["utvikling","Se etter mønstre i feil","En feil kan gi nyttig informasjon hvis du ser på hva som skjedde og hva du kan prøve neste gang.","Skriv ned én ting du lærte av en feil denne uken."],
  ["utvikling","Hent frem fra hukommelsen","Prøv å huske det du har lært før du ser på notatene igjen. Sjekk deretter hva du fikk med deg.","Lukk notatene og skriv tre ting du husker fra sist du øvde."],
  ["utvikling","Del opp en stor oppgave","Et tydelig første steg kan gjøre det lettere å komme i gang når noe føles uoversiktlig.","Velg én utsatt oppgave og gjør det første steget i fem minutter."],
  ["glede","Tillat litt tull","Hverdagen trenger ikke være alvorlig hele tiden. Lek og humor kan gi fine øyeblikk sammen med andre.","Fortell en morsom historie eller finn på noe lekent med noen du er trygg på."],
  ["glede","Legg merke til et fint øyeblikk","Når noe hyggelig skjer, kan du stoppe opp og legge merke til det. Det kan gjøre det lettere å huske opplevelsen senere.","Finn tre små ting du likte ved dagen i kveld."],
  ["glede","Gjør noe bare fordi du liker det","En hobby eller en liten tur kan få være verdifull selv om du ikke oppnår et bestemt mål.","Sett av femten minutter til noe du synes er gøy."],
  ["glede","Lag et lite avbrekk","Et miljøskifte kan gi dagen en hyggelig pause. Velg noe som passer energien og tiden du har.","Ta en kort tur et sted du liker, gjerne sammen med noen."],
  ["glede","Feir en liten seier","Du kan gi deg selv anerkjennelse for innsatsen underveis. Del gjerne det du er fornøyd med med noen du stoler på.","Fortell noen om én liten ting du fikk til i dag."],
  ["hverdag","Gjør morgendagen enklere","En liten forberedelse kan spare tid og valg når du har det travelt.","Legg frem klær eller pakk det du trenger til i morgen."],
  ["hverdag","Rydd én liten flate","En avgrenset oppgave kan være lettere å starte med enn å rydde alt på en gang.","Sett en timer på fem minutter og rydd én flate."],
  ["hverdag","Kom deg litt ut","En kort tur kan gi bevegelse og et avbrekk. Tilpass lengden til dagsformen og været.","Ta en rolig gåtur på ti minutter hvis det passer i dag."],
  ["hverdag","Velg dagens viktigste ting","Når alt virker like viktig, kan du velge én oppgave som vil gjøre dagen litt enklere når den er ferdig.","Skriv ned én ting du ønsker å prioritere i dag."],
  ["hverdag","Legg inn tid til mat","Regelmessige måltider kan gjøre det lettere å få i seg nok mat gjennom en travel dag.","Planlegg et enkelt måltid du kan glede deg til senere."]
].map(([category,title,why,action],i)=>({id:"tip-"+i,category,title,why,action}));

const ICONS = {
  leaf:'<path d="M20 4C10 3 4 7 4 14a6 6 0 0 0 6 6c7 0 10-7 10-16Z"/><path d="M3 22c3-7 7-11 13-15"/>',
  heart:'<path d="M20.8 8.6c0 4.4-5.5 8.4-8.8 11-3.3-2.6-8.8-6.6-8.8-11a4.8 4.8 0 0 1 8.8-2.7 4.8 4.8 0 0 1 8.8 2.7Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  book:'<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/>',
  spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  home:'<path d="m3 10 9-7 9 7v10h-6v-7H9v7H3Z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4Z"/>',
  history:'<path d="M3 12a9 9 0 1 1 2.7 6.5M3 5v7h7m2-5v5l3 2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  shuffle:'<path d="M3 6h3c5 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 3.5-2 5-5m2-3c1.5-3 3-4 5-4h3m-4-4 4 4-4 4"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  plus:'<path d="M12 4v16M4 12h16"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function localDay(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayNumber(d=new Date()){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function dailyTips(d=new Date()){
  const keys=Object.keys(CATEGORIES), n=dayNumber(d);
  return [0,1,2].map((offset)=>{
    const cat=keys[(n+offset)%keys.length], pool=TIPS.filter(t=>t.category===cat);
    return pool[Math.floor(n/keys.length)%pool.length];
  });
}
const STORAGE_KEY='livstips.v1';
function initialState(){return {saved:[],events:[],custom:[]}}
let storageOK=true;
function loadState(){
  try {
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw)return initialState();
    const s=JSON.parse(raw);
    return {saved:Array.isArray(s.saved)?s.saved.filter(x=>typeof x==='string'):[],
      events:Array.isArray(s.events)?s.events.filter(x=>x && typeof x.id==='string' && typeof x.day==='string'):[],
      custom:Array.isArray(s.custom)?s.custom.filter(x=>x && typeof x.id==='string' && Object.hasOwn(CATEGORIES,x.category) && typeof x.title==='string' && typeof x.why==='string' && typeof x.action==='string'):[]};
  }catch(e){storageOK=false;return initialState()}
}
let state=loadState(), route='today', filter='all', query='', selected=null, lastDay=localDay(), toastTimer;
const $=id=>document.getElementById(id);
function persist(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));storageOK=true}catch(e){storageOK=false;toast('Kunne ikke lagre på denne enheten.')}}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2400)}
function allTips(){return [...TIPS,...state.custom]}
function findTip(id){return allTips().find(t=>t.id===id)}
function done(id){return state.events.some(e=>e.id===id && e.day===localDay())}
function saved(id){return state.saved.includes(id)}
function toggleSave(id){
  if(!findTip(id))return;
  const was=saved(id);
  state.saved=was?state.saved.filter(x=>x!==id):[...state.saved,id];
  persist();render();refreshDetail();toast(was?'Fjernet fra lagret':'Lagret til senere');
}
function toggleDone(id){
  if(!findTip(id))return;
  const was=done(id);
  state.events=was?state.events.filter(e=>!(e.id===id && e.day===localDay())):[...state.events,{id,day:localDay(),time:new Date().toISOString()}];
  persist();render();refreshDetail();toast(was?'Markert som ikke gjort':'Fin liten handling gjennomført!');
}
const NAV=[['today','I dag','home'],['explore','Utforsk','compass'],['saved','Lagret','bookmark'],['history','Historikk','history']];
function navHTML(){return NAV.map(([id,label,ico])=>'<button class="navbtn '+(route===id?'active':'')+'" data-route="'+id+'" '+(route===id?'aria-current="page"':'')+'>'+icon(ico)+label+'</button>').join('')}
function tag(cat){const c=CATEGORIES[cat];return '<span class="tag">'+icon(c.icon)+esc(c.label)+'</span>'}
function saveButton(id){return '<button class="iconbtn '+(saved(id)?'saved':'')+'" data-save="'+esc(id)+'" aria-label="'+(saved(id)?'Fjern fra lagret':'Lagre tips')+'" aria-pressed="'+saved(id)+'">'+icon('bookmark')+'</button>'}
function card(t){return '<article class="card"><span class="caticon '+CATEGORIES[t.category].color+'">'+icon(CATEGORIES[t.category].icon)+'</span><span class="note" style="margin-top:8px;font-size:12px">'+esc(CATEGORIES[t.category].label)+'</span><h3>'+esc(t.title)+'</h3><p>'+esc(t.why)+'</p><div class="cardfoot"><button class="textbtn" data-detail="'+esc(t.id)+'">Se handling '+icon('arrow')+'</button>'+saveButton(t.id)+'</div></article>'}
function landscape(){return `<div class="landscape" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#376b59"/><stop offset="1" stop-color="#a9b98b"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0h400v300H0z"/>
<circle cx="288" cy="76" r="36" fill="#f4d88b"/>
<path d="M0 190 76 119 126 154 210 81 300 168 350 130 400 164V300H0Z" fill="#829d80"/>
<path d="m168 118 42-37 43 42-42-17-17 15z" fill="#d0d7b1"/>
<path d="M0 216Q78 146 162 194T305 166Q357 147 400 180V300H0Z" fill="#527d64"/>
<path d="M0 246q76-58 162-22t143-12q55-34 95-10v98H0Z" fill="#315e49"/>
<path d="M0 280q80-42 178-17t222-30v67H0Z" fill="#204a39"/>
<g fill="#254d3d"><path d="m342 182-13 27h7l-12 20h36l-12-20h7z"/><path d="m369 165-17 34h8l-14 24h46l-14-24h8z"/></g>
</svg></div>`}
function todayPage(){
  const tips=dailyTips(), t=tips[0];
  return '<div class="pagehead"><p class="eyebrow">Små steg i hverdagen</p><h1>God dag!</h1><p class="sub">Litt inspirasjon til deg selv og menneskene rundt deg.</p></div>'+
  '<section class="hero">'+landscape()+'<div class="herocontent">'+tag(t.category)+'<h2>'+esc(t.title)+'</h2><p>'+esc(t.why)+'</p><div class="heroaction"><strong>Prøv dette i dag</strong><span>'+esc(t.action)+'</span></div><div class="actions">'+
  '<button class="primary" data-done="'+t.id+'">'+icon('check')+(done(t.id)?'Gjort i dag':'Marker som gjort')+'</button>'+
  '<button class="herooutline" data-save="'+t.id+'" aria-pressed="'+saved(t.id)+'">'+icon('bookmark')+(saved(t.id)?'Lagret':'Lagre')+'</button></div></div></section>'+
  '<section class="section"><div class="sectionhead"><h2>Flere tips i dag</h2><button class="textbtn" data-route="explore">Utforsk '+icon('arrow')+'</button></div><div class="grid">'+tips.slice(1).map(card).join('')+'</div></section>'+
  '<section class="section"><div class="sectionhead"><h2>Finn et tema</h2></div><div class="catgrid">'+Object.entries(CATEGORIES).map(([id,c])=>'<button class="catbtn" data-cat="'+id+'"><span class="caticon '+c.color+'">'+icon(c.icon)+'</span>'+esc(c.label)+'</button>').join('')+'</div></section>'+
  '<p class="note">Nye tips hver dag. Velg det som passer deg og dagen din.</p>';
}
function exploreResults(){
  const q=query.trim().toLocaleLowerCase('nb');
  const list=allTips().filter(t=>(filter==='all'||t.category===filter)&&(!q||[t.title,t.why,t.action,CATEGORIES[t.category].label].join(' ').toLocaleLowerCase('nb').includes(q)));
  return list.length?'<div class="grid">'+list.map(card).join('')+'</div>':'<div class="empty">Ingen tips passer søket. Prøv et annet ord eller tema.</div>';
}
function explorePage(){return '<div class="pagehead headrow"><div><p class="eyebrow">Tipsbibliotek</p><h1>Utforsk</h1></div><button class="secondary" data-new="1">'+icon('plus')+'Eget tips</button></div>'+
  '<label for="search" class="eyebrow">Søk i tips</label><input class="search" id="search" type="search" placeholder="Søk etter et tips …" value="'+esc(query)+'">'+
  '<div class="filters" aria-label="Velg tema">'+[['all',{label:'Alle'}],...Object.entries(CATEGORIES)].map(([id,c])=>'<button class="chip '+(filter===id?'active':'')+'" data-filter="'+id+'" aria-pressed="'+(filter===id)+'">'+esc(c.label)+'</button>').join('')+'</div><div id="results">'+exploreResults()+'</div>'}
function savedPage(){
  const list=allTips().filter(t=>saved(t.id));
  return '<div class="pagehead"><p class="eyebrow">Din samling</p><h1>Lagret</h1><p class="sub">Tips du vil finne igjen senere.</p></div>'+
  (list.length?'<div class="grid">'+list.map(card).join('')+'</div>':'<div class="empty">Du har ingen lagrede tips ennå. Trykk på bokmerket på et tips for å lagre det.</div>');
}
function historyPage(){
  const events=[...state.events].reverse().filter(e=>findTip(e.id));
  return '<div class="pagehead"><p class="eyebrow">Små handlinger</p><h1>Historikk</h1><p class="sub">Her ser du tipsene du har markert som gjort.</p></div>'+
  (events.length?events.map(e=>{const t=findTip(e.id);return '<div class="historyrow"><span class="caticon '+CATEGORIES[t.category].color+'">'+icon('check')+'</span><div><strong>'+esc(t.title)+'</strong><small>'+esc(e.day)+'</small></div><button class="textbtn" data-detail="'+esc(t.id)+'">Se '+icon('arrow')+'</button></div>'}).join(''):'<div class="empty">Historikken er tom. Marker en handling som gjort, så dukker den opp her.</div>');
}
function render(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  $('desktopnav').innerHTML=navHTML();$('bottomnav').innerHTML=navHTML();
  $('todaydate').textContent=new Intl.DateTimeFormat('nb-NO',{day:'numeric',month:'long'}).format(new Date());
  $('main').innerHTML=({today:todayPage,explore:explorePage,saved:savedPage,history:historyPage}[route])()+
    (!storageOK?'<p class="note" role="alert">Lagring er utilgjengelig i denne nettleseren. Endringer kan forsvinne når du lukker siden.</p>':'');
}
function showDetail(id){if(!findTip(id))return;selected=id;refreshDetail();if(!$('detail').open)$('detail').showModal()}
function refreshDetail(){
  if(!selected)return;const t=findTip(selected);if(!t)return;
  $('detailbody').innerHTML='<div class="dialoghead">'+tag(t.category)+'<button class="iconbtn" data-close="detail" aria-label="Lukk">'+icon('x')+'</button></div>'+
  '<h2>'+esc(t.title)+'</h2><p class="dialogtext">'+esc(t.why)+'</p><div class="taskbox"><strong>En liten handling</strong>'+esc(t.action)+'</div>'+
  '<div class="actions"><button class="primary" data-done="'+esc(t.id)+'">'+icon('check')+(done(t.id)?'Gjort i dag':'Marker som gjort')+'</button>'+
  '<button class="secondary" data-save="'+esc(t.id)+'">'+icon('bookmark')+(saved(t.id)?'Lagret':'Lagre')+'</button></div>'+
  (t.id.startsWith('custom-')?'<button class="textbtn" data-delete="'+esc(t.id)+'">Slett eget tips</button>':'');
}
function navigate(next){
  if(!NAV.some(n=>n[0]===next))return;
  route=next;if(location.hash!=='#'+next)location.hash=next;
  render();window.scrollTo(0,0);
}
function readRoute(){const r=location.hash.slice(1);route=NAV.some(n=>n[0]===r)?r:'today';render()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.route){navigate(d.route)}
  else if(d.cat){filter=d.cat;query='';navigate('explore')}
  else if(d.filter){filter=d.filter;render()}
  else if(d.detail){showDetail(d.detail)}
  else if(d.save){toggleSave(d.save)}
  else if(d.done){toggleDone(d.done)}
  else if(d.close){$(d.close).close()}
  else if(d.new){$('tipform').reset();$('editor').showModal()}
  else if(d.delete && d.delete.startsWith('custom-')){
    if(!confirm('Vil du slette dette tipset og historikken for det?'))return;
    const id=d.delete;state.custom=state.custom.filter(t=>t.id!==id);state.saved=state.saved.filter(x=>x!==id);state.events=state.events.filter(x=>x.id!==id);
    persist();$('detail').close();selected=null;render();toast('Tips slettet');
  }
});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;$('results').innerHTML=exploreResults()}});
$('tipcat').innerHTML=Object.entries(CATEGORIES).map(([k,c])=>'<option value="'+k+'">'+esc(c.label)+'</option>').join('');
$('tipform').addEventListener('submit',e=>{
  e.preventDefault();
  const title=$('tiptitle').value.trim(), why=$('tipwhy').value.trim(), action=$('tipaction').value.trim(), category=$('tipcat').value;
  if(!title||!why||!action||!Object.hasOwn(CATEGORIES,category)){toast('Fyll ut alle feltene.');return}
  const id='custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,10);
  state.custom.push({id,title,why,action,category});persist();$('editor').close();filter='all';query='';render();toast('Ditt tips er lagret');
});
$('detail').addEventListener('close',()=>{selected=null});
for(const id of ['detail','editor'])$(id).addEventListener('click',e=>{if(e.target===$(id)){const r=$(id).getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$(id).close()}});
window.addEventListener('hashchange',readRoute);
function checkDay(){if(localDay()!==lastDay){lastDay=localDay();render()}}
document.addEventListener('visibilitychange',checkDay);
setInterval(checkDay,60000);
readRoute();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
