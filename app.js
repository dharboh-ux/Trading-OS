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
const COMPASS_SECTIONS={
  person:{label:'Hvem jeg vil være',hint:'Hvordan ønsker jeg å møte meg selv og andre?',icon:'heart'},
  value:{label:'Dette står jeg for',hint:'Verdier jeg vil la valgene mine følge.',icon:'compass'},
  reminder:{label:'Mine påminnelser',hint:'Tanker jeg vil ta med meg i hverdagen.',icon:'leaf'}
};
function starterCompass(){
  return [
    {id:'start-1',kind:'person',title:'En som lytter og viser omtanke',detail:'Jeg vil huske det folk forteller og følge opp senere.'},
    {id:'start-2',kind:'person',title:'En trygg kjæreste og venn',detail:'Jeg vil sette av tid til menneskene jeg er glad i.'},
    {id:'start-3',kind:'value',title:'Vennlighet',detail:'Møte folk med varme, også i små situasjoner.'},
    {id:'start-4',kind:'value',title:'Takknemlighet',detail:'Legge merke til det gode og si takk.'},
    {id:'start-5',kind:'value',title:'Hjelpsomhet',detail:'Hjelpe når jeg kan, uten å forvente noe tilbake.'},
    {id:'start-6',kind:'reminder',title:'Gi plass til humor',detail:'Jeg kan ta livet litt lettere og le når det passer.'},
    {id:'start-7',kind:'reminder',title:'Små steg over tid',detail:'Fem minutter om dagen blir over 30 timer på ett år.'}
  ];
}
function initialState(){return {saved:[],events:[],custom:[],compass:starterCompass()}}
let storageOK=true, canWrite=true;
function loadState(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw)return initialState();
    const s=JSON.parse(raw);
    if(!s || typeof s!=='object' || Array.isArray(s))throw Error('Ugyldig lagring');
    return {...s,
      saved:Array.isArray(s.saved)?s.saved.filter(x=>typeof x==='string'):[],
      events:Array.isArray(s.events)?s.events.filter(x=>x && typeof x.id==='string' && typeof x.day==='string'):[],
      custom:Array.isArray(s.custom)?s.custom.filter(x=>x && typeof x.id==='string' && Object.hasOwn(CATEGORIES,x.category) && typeof x.title==='string' && typeof x.why==='string' && typeof x.action==='string'):[],
      compass:Array.isArray(s.compass)?s.compass.filter(x=>x && typeof x.id==='string' && Object.hasOwn(COMPASS_SECTIONS,x.kind) && typeof x.title==='string' && typeof x.detail==='string'):starterCompass()
    };
  }catch(e){storageOK=false;canWrite=false;return initialState()}
}
let state=loadState(), route='compass', filter='all', query='', selected=null, editing=null, lastDay=localDay(), toastTimer;
const $=id=>document.getElementById(id);
function toast(msg){
  $('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2400);
}
function persist(){
  if(!canWrite){toast('Lagringen kunne ikke leses. Endringer er ikke lagret.');return false}
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));storageOK=true;return true}
  catch(e){storageOK=false;toast('Kunne ikke lagre på denne enheten.');return false}
}
function allTips(){return [...TIPS,...state.custom]}
function findTip(id){return allTips().find(t=>t.id===id)}
function done(id){return state.events.some(e=>e.id===id && e.day===localDay())}
function saved(id){return state.saved.includes(id)}
function toggleSave(id){
  if(!findTip(id))return;
  const was=saved(id);state.saved=was?state.saved.filter(x=>x!==id):[...state.saved,id];
  const ok=persist();render();refreshDetail();if(ok)toast(was?'Fjernet fra lagret':'Lagret til senere');
}
function toggleDone(id){
  if(!findTip(id))return;
  const was=done(id);
  state.events=was?state.events.filter(e=>!(e.id===id && e.day===localDay())):[...state.events,{id,day:localDay(),time:new Date().toISOString()}];
  const ok=persist();render();refreshDetail();if(ok)toast(was?'Markert som ikke gjort':'Markert som gjort');
}
const NAV=[['compass','Kompass','compass'],['today','I dag','sun'],['explore','Tips','book'],['saved','Samling','bookmark']];
const ROUTES=['compass','today','explore','saved','history','perspective'];
function activeNav(){return route==='history'?'saved':route==='perspective'?'compass':route}
function navHTML(){return NAV.map(([id,label,ico])=>'<button class="navbtn '+(activeNav()===id?'active':'')+'" data-route="'+id+'" '+(activeNav()===id?'aria-current="page"':'')+'>'+icon(ico)+label+'</button>').join('')}
function tag(cat){const c=CATEGORIES[cat];return '<span class="tag">'+icon(c.icon)+esc(c.label)+'</span>'}
function saveButton(id){return '<button class="iconbtn '+(saved(id)?'saved':'')+'" data-save="'+esc(id)+'" aria-label="'+(saved(id)?'Fjern fra lagret':'Lagre tips')+'" aria-pressed="'+saved(id)+'">'+icon('bookmark')+'</button>'}
function card(t){return '<article class="tipcard"><div class="tiptop">'+tag(t.category)+saveButton(t.id)+'</div><h3>'+esc(t.title)+'</h3><p>'+esc(t.why)+'</p><button class="textbtn" data-detail="'+esc(t.id)+'">Se handling '+icon('arrow')+'</button></article>'}
function heading(kicker,title,description){
  return '<div class="pagehead"><p class="eyebrow">'+esc(kicker)+'</p><h1>'+esc(title)+'</h1><p class="sub">'+esc(description)+'</p></div>';
}
function compassPage(){
  const sections=Object.entries(COMPASS_SECTIONS).map(([kind,c])=>{
    const items=state.compass.filter(x=>x.kind===kind);
    return '<section class="compasssection"><div class="sectionhead"><div><h2>'+esc(c.label)+'</h2><p class="sectionhint">'+esc(c.hint)+'</p></div><button class="iconbtn addbtn" data-add="'+kind+'" aria-label="Legg til i '+esc(c.label)+'">'+icon('plus')+'</button></div>'+
    '<div class="entries">'+(items.length?items.map(x=>'<button class="entry" data-edit="'+esc(x.id)+'"><span class="entrytext"><strong>'+esc(x.title)+'</strong>'+(x.detail?'<span>'+esc(x.detail)+'</span>':'')+'</span><span class="editlabel">Endre</span></button>').join(''):'<p class="emptyline">Ingen notater ennå.</p>')+'</div></section>';
  }).join('');
  return heading('Din personlige samling','Mitt kompass','Hvem du vil være, hva du står for, og det du vil huske.')+
    '<div class="compasstools"><button class="primary" data-add="person">'+icon('plus')+'Legg til noe</button></div>'+
    '<div class="compasssections">'+sections+'</div>'+
    '<button class="perspectivelink" data-route="perspective"><span class="perspectiveicon">'+icon('spark')+'</span><span><strong>Små vaner over tid</strong><small>Se hva noen få minutter om dagen kan bli.</small></span>'+icon('arrow')+'</button>'+
    '<p class="note">Startpunktene er forslag du kan endre eller slette. Legg til nye tanker når du kommer på dem.</p>';
}
function todayPage(){
  const tips=dailyTips(),t=tips[0];
  return heading('Daglig inspirasjon','I dag','Et lite tips du kan ta med deg videre.')+
  '<section class="feature">'+tag(t.category)+'<h2>'+esc(t.title)+'</h2><p>'+esc(t.why)+'</p><div class="taskbox"><strong>Prøv dette</strong>'+esc(t.action)+'</div>'+
  '<div class="actions"><button class="primary" data-done="'+t.id+'">'+icon('check')+(done(t.id)?'Gjort i dag':'Marker som gjort')+'</button><button class="secondary" data-save="'+t.id+'">'+icon('bookmark')+(saved(t.id)?'Lagret':'Lagre')+'</button></div></section>'+
  '<section class="section"><h2>Flere tips i dag</h2><div class="tiplist">'+tips.slice(1).map(card).join('')+'</div></section>'+
  '<button class="perspectivelink" data-route="perspective"><span class="perspectiveicon">'+icon('spark')+'</span><span><strong>Små vaner over tid</strong><small>Se noen eksempler på akkumulert tid.</small></span>'+icon('arrow')+'</button>';
}
function exploreResults(){
  const q=query.trim().toLocaleLowerCase('nb');
  const list=allTips().filter(t=>(filter==='all'||t.category===filter)&&(!q||[t.title,t.why,t.action,CATEGORIES[t.category].label].join(' ').toLocaleLowerCase('nb').includes(q)));
  return list.length?'<div class="tiplist">'+list.map(card).join('')+'</div>':'<p class="emptyline">Ingen tips passer søket.</p>';
}
function explorePage(){
  return heading('Tipsbibliotek','Utforsk tips','Finn et tema eller skriv ditt eget tips.')+
  '<button class="secondary" data-new="1">'+icon('plus')+'Eget tips</button>'+
  '<label for="search" class="fieldlabel">Søk i tips</label><input class="search" id="search" type="search" placeholder="Søk etter et tips …" value="'+esc(query)+'">'+
  '<div class="filters" aria-label="Velg tema">'+[['all',{label:'Alle'}],...Object.entries(CATEGORIES)].map(([id,c])=>'<button class="chip '+(filter===id?'active':'')+'" data-filter="'+id+'" aria-pressed="'+(filter===id)+'">'+esc(c.label)+'</button>').join('')+'</div><div id="results">'+exploreResults()+'</div>';
}
function collectionPage(){
  const history=route==='history',list=allTips().filter(t=>saved(t.id)),events=[...state.events].reverse().filter(e=>findTip(e.id));
  const tabs='<div class="filters"><button class="chip '+(!history?'active':'')+'" data-route="saved">Lagret</button><button class="chip '+(history?'active':'')+'" data-route="history">Historikk</button></div>';
  const content=history?(events.length?'<div class="entries">'+events.map(e=>'<button class="entry" data-detail="'+esc(e.id)+'"><span class="entrytext"><strong>'+esc(findTip(e.id).title)+'</strong><span>'+esc(e.day)+'</span></span>'+icon('arrow')+'</button>').join('')+'</div>':'<p class="emptyline">Ingen handlinger markert ennå.</p>'):
  (list.length?'<div class="tiplist">'+list.map(card).join('')+'</div>':'<p class="emptyline">Trykk på bokmerket på et tips for å lagre det.</p>');
  return heading('Din samling','Samling','Lagrede tips og handlinger du har gjort.')+tabs+content;
}
function perspectivePage(){
  const examples=[
    ['Håndstående','5 minutter daglig','30 t 25 min på ett år','40 år med samme rytme tilsvarer omtrent 1 217 timer. Øv rolig og ta pauser når du trenger det.'],
    ['Lesing','10 minutter daglig','60 t 50 min på ett år','Små lesestunder kan bli mange timer med fordypning.'],
    ['Språk','15 minutter daglig','91 t 15 min på ett år','Bruk litt tid på å hente frem ord du allerede har lært.'],
    ['Kontakt','5 minutter daglig','30 t 25 min på ett år','Bruk et lite øyeblikk på å følge opp noen du er glad i.']
  ];
  return heading('Perspektiv','Små vaner over tid','Se hvor mye tid små handlinger kan bli til.')+
  '<div class="entries">'+examples.map(([title,habit,total,detail])=>'<article class="example"><p class="eyebrow">'+esc(title)+'</p><h2>'+esc(total)+'</h2><p><strong>'+esc(habit)+'</strong></p><p>'+esc(detail)+'</p></article>').join('')+'</div>'+
  '<p class="note">Regnet med 365 dager per år. Tallene viser samlet tid, og utvikling avhenger av hvordan du øver.</p>'+
  '<button class="primary" data-add="reminder">'+icon('plus')+'Legg til egen påminnelse</button>';
}
function render(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  $('desktopnav').innerHTML=navHTML();$('bottomnav').innerHTML=navHTML();
  $('todaydate').textContent=new Intl.DateTimeFormat('nb-NO',{day:'numeric',month:'long'}).format(new Date());
  $('main').innerHTML=({compass:compassPage,today:todayPage,explore:explorePage,saved:collectionPage,history:collectionPage,perspective:perspectivePage}[route])()+
  (!storageOK?'<p class="note" role="alert">Lagringen er utilgjengelig eller kunne ikke leses. Endringer kan gå tapt.</p>':'');
}
function navigate(next){
  if(!ROUTES.includes(next))return;
  route=next;if(location.hash!=='#'+next)location.hash=next;
  render();window.scrollTo(0,0);
}
function readRoute(){const r=location.hash.slice(1);route=ROUTES.includes(r)?r:'compass';render()}
function showDetail(id){if(!findTip(id))return;selected=id;refreshDetail();if(!$('detail').open)$('detail').showModal()}
function refreshDetail(){
  if(!selected)return;const t=findTip(selected);if(!t)return;
  $('detailbody').innerHTML='<div class="dialoghead">'+tag(t.category)+'<button class="iconbtn" data-close="detail" aria-label="Lukk">'+icon('x')+'</button></div>'+
  '<h2>'+esc(t.title)+'</h2><p class="dialogtext">'+esc(t.why)+'</p><div class="taskbox"><strong>En liten handling</strong>'+esc(t.action)+'</div>'+
  '<div class="actions"><button class="primary" data-done="'+esc(t.id)+'">'+icon('check')+(done(t.id)?'Gjort i dag':'Marker som gjort')+'</button>'+
  '<button class="secondary" data-save="'+esc(t.id)+'">'+icon('bookmark')+(saved(t.id)?'Lagret':'Lagre')+'</button></div>'+
  (t.id.startsWith('custom-')?'<button class="textbtn" data-delete="'+esc(t.id)+'">Slett eget tips</button>':'');
}
function openCompass(kind,id=null){
  const item=id?state.compass.find(x=>x.id===id):null;
  if(id&&!item)return;
  editing=id;
  $('compassform').reset();
  $('compassheading').textContent=item?'Endre notat':'Legg til i kompasset';
  $('compasskind').value=item?item.kind:(Object.hasOwn(COMPASS_SECTIONS,kind)?kind:'person');
  $('compasstitle').value=item?item.title:'';
  $('compassdetail').value=item?item.detail:'';
  $('removecompass').hidden=!item;
  $('compasseditor').showModal();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.route){navigate(d.route)}
  else if(d.add){openCompass(d.add)}
  else if(d.edit){openCompass(null,d.edit)}
  else if(d.filter){filter=d.filter;render()}
  else if(d.detail){showDetail(d.detail)}
  else if(d.save){toggleSave(d.save)}
  else if(d.done){toggleDone(d.done)}
  else if(d.close){$(d.close).close()}
  else if(d.new){$('tipform').reset();$('editor').showModal()}
  else if(d.delete && d.delete.startsWith('custom-')){
    if(!confirm('Vil du slette dette tipset og historikken for det?'))return;
    const id=d.delete;state.custom=state.custom.filter(t=>t.id!==id);state.saved=state.saved.filter(x=>x!==id);state.events=state.events.filter(x=>x.id!==id);
    const ok=persist();$('detail').close();selected=null;render();if(ok)toast('Tips slettet');
  }
});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;$('results').innerHTML=exploreResults()}});
$('tipcat').innerHTML=Object.entries(CATEGORIES).map(([k,c])=>'<option value="'+k+'">'+esc(c.label)+'</option>').join('');
$('compasskind').innerHTML=Object.entries(COMPASS_SECTIONS).map(([k,c])=>'<option value="'+k+'">'+esc(c.label)+'</option>').join('');
$('compassform').addEventListener('submit',e=>{
  e.preventDefault();
  const kind=$('compasskind').value,title=$('compasstitle').value.trim(),detail=$('compassdetail').value.trim();
  if(!Object.hasOwn(COMPASS_SECTIONS,kind)||!title)return;
  if(editing){const item=state.compass.find(x=>x.id===editing);if(!item)return;Object.assign(item,{kind,title,detail})}
  else state.compass.push({id:'personal-'+Date.now()+'-'+Math.random().toString(36).slice(2,10),kind,title,detail});
  const ok=persist();$('compasseditor').close();render();if(ok)toast('Notat lagret');
});
$('removecompass').addEventListener('click',()=>{
  if(!editing||!confirm('Vil du slette dette notatet?'))return;
  state.compass=state.compass.filter(x=>x.id!==editing);
  const ok=persist();$('compasseditor').close();render();if(ok)toast('Notat slettet');
});
$('tipform').addEventListener('submit',e=>{
  e.preventDefault();
  const title=$('tiptitle').value.trim(),why=$('tipwhy').value.trim(),action=$('tipaction').value.trim(),category=$('tipcat').value;
  if(!title||!why||!action||!Object.hasOwn(CATEGORIES,category)){toast('Fyll ut alle feltene.');return}
  state.custom.push({id:'custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,10),title,why,action,category});
  const ok=persist();$('editor').close();filter='all';query='';render();if(ok)toast('Ditt tips er lagret');
});
$('detail').addEventListener('close',()=>{selected=null});
for(const id of ['detail','editor','compasseditor'])$(id).addEventListener('click',e=>{
  if(e.target===$(id)){const r=$(id).getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$(id).close()}
});
window.addEventListener('hashchange',readRoute);
function checkDay(){if(localDay()!==lastDay){lastDay=localDay();render()}}
document.addEventListener('visibilitychange',checkDay);
setInterval(checkDay,60000);
readRoute();
if ('serviceWorker' in navigator && location.protocol==='https:') {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
