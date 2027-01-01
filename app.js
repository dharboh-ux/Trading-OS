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
const KEY='livstips.v1';
const KINDS={
  person:'Hvem jeg vil være',value:'Dette står jeg for',priority:'Viktigst for meg',reminder:'Mine påminnelser',
  habit:'Vaner',quote:'Sitater',tip:'Tips'
};
const GROUPS=[
  {label:'Alt',kinds:Object.keys(KINDS)},
  {label:'Mitt',kinds:['person','value','priority','reminder']},
  {label:'Vaner',kinds:['habit']},{label:'Sitater',kinds:['quote']},
  {label:'Tips',kinds:['tip']},{label:'Lagret',kinds:Object.keys(KINDS)}
];
const SEED_COMPASS=[
  ['start-1','person','En som lytter og viser omtanke','Jeg vil huske det folk forteller og følge opp senere.'],
  ['start-2','person','En trygg kjæreste og venn','Jeg vil sette av tid til menneskene jeg er glad i.'],
  ['start-3','value','Vennlighet','Møte folk med varme, også i små situasjoner.'],
  ['start-4','value','Takknemlighet','Legge merke til det gode og si takk.'],
  ['start-5','value','Hjelpsomhet','Hjelpe når jeg kan, uten å forvente noe tilbake.'],
  ['start-6','reminder','Gi plass til humor','Jeg kan ta livet litt lettere og le når det passer.'],
  ['start-7','reminder','Små steg over tid','Fem minutter om dagen blir over 30 timer på ett år.']
].map(([id,kind,title,detail])=>({id,kind,title,detail}));
const SEED_EXTRA=[
  ['seed-h1','habit','Les i 10 minutter','Finn et tidspunkt som passer deg.'],
  ['seed-h2','habit','Følg opp noen','Send en kort melding eller spør hvordan det går.'],
  ['seed-q1','quote','Gi det lille du gjør i dag litt plass i morgendagen.','Egen formulering'],
  ['seed-q2','quote','Du kan være seriøs om det viktige og fortsatt le mye.','Egen formulering'],
  ['seed-q3','quote','Vær den som gjør det litt lettere å være seg selv.','Egen formulering']
].map(([id,kind,title,detail])=>({id,kind,title,detail}));
const PERSPECTIVES=[
  ['Håndstående','5 minutter daglig','30 t 25 min på ett år. På 40 år blir det omtrent 1 217 timer.'],
  ['Lesing','10 minutter daglig','60 t 50 min på ett år.'],
  ['Språk','15 minutter daglig','91 t 15 min på ett år.']
].map(([title,detail,action],i)=>({id:'perspective-'+i,kind:'tip',title:title+' over tid',detail,action,category:'hverdag',builtin:true}));
const BUILTINS=[...PERSPECTIVES,...TIPS.map(t=>({id:t.id,kind:'tip',title:t.title,detail:t.why,action:t.action,category:t.category,builtin:true}))];
function initial(){return {saved:[],events:[],custom:[],compass:SEED_COMPASS.map(x=>({...x})),extras:SEED_EXTRA.map(x=>({...x})),tipOverrides:{},hiddenTips:[]}}
let canWrite=true,storageOK=true;
function loadState(){
  try{
    const raw=localStorage.getItem(KEY);if(!raw)return initial();
    const s=JSON.parse(raw);if(!s||typeof s!=='object'||Array.isArray(s))throw Error('Ugyldig lagring');
    const base=initial();
    const valid=(x)=>x&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.detail==='string'&&Object.hasOwn(KINDS,x.kind);
    return {...s,
      saved:Array.isArray(s.saved)?s.saved.filter(x=>typeof x==='string'):[],
      events:Array.isArray(s.events)?s.events.filter(x=>x&&typeof x.id==='string'&&typeof x.day==='string'):[],
      custom:Array.isArray(s.custom)?s.custom.filter(x=>x&&typeof x.id==='string'&&Object.hasOwn(CATEGORIES,x.category)&&typeof x.title==='string'&&typeof x.why==='string'&&typeof x.action==='string'):[],
      compass:Array.isArray(s.compass)?s.compass.filter(valid):base.compass,
      extras:Array.isArray(s.extras)?s.extras.filter(valid):base.extras,
      tipOverrides:s.tipOverrides&&typeof s.tipOverrides==='object'?s.tipOverrides:{},
      hiddenTips:Array.isArray(s.hiddenTips)?s.hiddenTips.filter(x=>typeof x==='string'):[]
    };
  }catch(e){canWrite=false;storageOK=false;return initial()}
}
let state=loadState(), route='compass', query='', editing=null, toastTimer;
// Notes supplied in the user's screenshots. Import once, so edits and deletions stick.
const IMAGE_NOTES=[
  ['reminder','Skriv ned det som opptar meg','Jeg trenger ikke huske alt. Skriv det ned og velg ett lite steg.'],
  ['reminder','Små ting teller','Stell, bevegelse, hvile og tid med folk jeg er glad i.'],
  ['reminder','Gi plass til latter','Livet trenger ikke være så alvorlig hele tiden. Jeg kan le, tulle og ha det gøy.'],
  ['reminder','Ta vare på helsen med ro','Jeg kan ta vare på helsen uten å bekymre meg for hver eneste lille ting. Gode vaner over tid teller.'],
  ['reminder','Utvikling tar tid','Jeg trenger ikke få til alt på én dag.'],
  ['reminder','Øvelse og gjentakelse','Velg én ting å øve på om gangen.'],
  ['reminder','Husk å hvile og ha det gøy','Bruk tid på det som betyr noe for meg, og gi plass til hvile og glede.'],
  ['reminder','Ta kontakt selv om jeg er nervøs','Jeg kan være nervøs og likevel bli kjent med nye folk.'],
  ['reminder','Rett opp når jeg sier noe feil','Jeg kan lytte, beklage og prøve å rette opp.'],
  ['reminder','Vær avslappet rundt mat på besøk','Jeg kan spise det jeg har lyst på og kjenne etter hva jeg trenger.'],
  ['reminder','Velg hva jeg gjør videre','Jeg kan ikke styre alt som skjer, men jeg kan velge hva jeg gjør videre.'],
  ['value','Respekt','Behandle andre og meg selv med respekt. Ta hensyn til grenser, tid og ulikheter.'],
  ['value','Omtanke','Få andre til å føle seg sett og verdsatt. Vær hyggelig, også når jeg er uenig.'],
  ['value','Ærlighet','Si hva jeg føler og mener på en vennlig måte.'],
  ['value','Nysgjerrighet','Bli kjent med folk og prøv å forstå hvordan de ser verden.'],
  ['value','Utvikling','Vær villig til å lære, bruke erfaringene mine og bli bedre litt etter litt.'],
  ['value','Mot','Tørre å prøve, selv om jeg er usikker.'],
  ['priority','Helse','Spise næringsrikt, bevege meg naturlig og trene uten å overbelaste kroppen. Søvn og hvile hjelper meg å ha det bra og hente meg inn.'],
  ['priority','Relasjoner','Ta vare på menneskene jeg er glad i, bygge gode vennskap og være til stede for dem.'],
  ['priority','Kunnskap og utvikling','Lære nye ting og utvikle meg litt etter litt.'],
  ['priority','Ekte glede','Finne glede i opplevelser og mennesker jeg kan være meg selv med.'],
  ['priority','Økonomi','Penger kan gjøre livet lettere. Helse, nære relasjoner og ekte glede betyr mer for meg.']
].map(([kind,title,detail],i)=>({id:'image-note-'+i,kind,title,detail}));
if(!state.imageNotesImported){
  const existing=new Set(state.compass.map(x=>x.id));
  state.compass.push(...IMAGE_NOTES.filter(x=>!existing.has(x.id)));
  state.imageNotesImported=true;
  if(canWrite){
    try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){storageOK=false}
  }
}

const $=id=>document.getElementById(id);
// Additional notes supplied in the latest screenshots.
const MORE_HABITS=[
  ['note-hops','100 hopp for å starte dagen','Start med bevegelse og en følelse av mestring. Velg en roligere variant hvis det passer kroppen bedre.'],
  ['note-walk','En tur ute','Gå en tur ute i det fri når det passer.'],
  ['note-jan','Tenk på Jan','Når negative eller late tanker dukker opp, kan jeg kalle dem Jan. Jeg kan legge merke til dem og velge hva Darian vil gjøre videre.'],
  ['note-phone','Mindre unødvendig telefonbruk','Legg bort telefonen når den distraherer meg. Bruk notatene mine som oversikt.']
].map(([id,title,detail])=>({id,kind:'habit',title,detail}));
const MORE_REMINDERS=[
  ['note-simple','Hold dagen enkel','Jeg trenger ikke overkomplisere dagene mine.'],
  ['note-start','Start med noe som gir mestring','For eksempel 10 hopp eller litt rolig bevegelse hvis det passer. En god start kan gjøre resten av dagen lettere.'],
  ['note-plan','Lag en enkel plan','Velg få oppgaver. Eksempel: én time spansk med en pause på 10 minutter etter 30 minutter.'],
  ['note-reward','Sett av tid til noe hyggelig','Planlegg tid til en serie, et spill eller noe annet jeg liker etter dagens oppgaver.']
].map(([id,title,detail])=>({id,kind:'reminder',title,detail}));
if(!state.moreNotesImported){
  const ids=new Set([...state.compass,...state.extras].map(x=>x.id));
  state.extras.push(...MORE_HABITS.filter(x=>!ids.has(x.id)));
  state.compass.push(...MORE_REMINDERS.filter(x=>!ids.has(x.id)));
  state.moreNotesImported=true;
  if(canWrite){
    try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){storageOK=false}
  }
}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2500)}
function persist(){
  if(!canWrite){toast('Kunne ikke lese lagringen. Endringer er ikke lagret.');return false}
  try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;return true}
  catch(e){storageOK=false;toast('Kunne ikke lagre på denne enheten.');return false}
}
function allItems(){
  const custom=state.custom.map(t=>({id:t.id,kind:'tip',title:t.title,detail:t.why,action:t.action,category:t.category}));
  const tips=BUILTINS.filter(t=>!state.hiddenTips.includes(t.id)).map(t=>{
    const o=state.tipOverrides[t.id];return o&&typeof o.title==='string'&&typeof o.detail==='string'?{...t,...o,id:t.id,kind:'tip',builtin:true}:t;
  });
  return [...state.compass,...state.extras,...tips,...custom];
}
function findItem(id){return allItems().find(x=>x.id===id)}
function isSaved(id){return state.saved.includes(id)}
function isDone(id){return state.events.some(e=>e.id===id&&e.day===localDay())}
function saveAndRender(message){const ok=persist();render();if(ok)toast(message);return ok}
function toggleSaved(id){
  if(!findItem(id))return;
  const was=isSaved(id);state.saved=was?state.saved.filter(x=>x!==id):[...state.saved,id];
  saveAndRender(was?'Fjernet fra lagret':'Lagret');
}
function toggleDone(id){
  if(!findItem(id))return;
  const was=isDone(id);
  state.events=was?state.events.filter(e=>!(e.id===id&&e.day===localDay())):[...state.events,{id,day:localDay(),time:new Date().toISOString()}];
  saveAndRender(was?'Markering fjernet':'Markert som gjort i dag');
}
const PAGES={
  compass:{title:'Mitt kompass',label:'Kompass',icon:'compass',kinds:['person','value','priority'],add:'person',sub:'Hvem jeg vil være, hva jeg står for og hva som betyr mest.'},
  reminders:{title:'Mine påminnelser',label:'Påminnelser',icon:'leaf',kinds:['reminder'],add:'reminder',sub:'Tanker jeg vil huske i hverdagen.'},
  habits:{title:'Vaner',label:'Vaner',icon:'check',kinds:['habit'],add:'habit',sub:'Små handlinger du kan krysse av hver dag.'},
  quotes:{title:'Sitater',label:'Sitater',icon:'book',kinds:['quote'],add:'quote',sub:'Ord og tanker du vil ta vare på.'},
  tips:{title:'Livstips',label:'Tips',icon:'spark',kinds:['tip'],add:'tip',sub:'Råd, ideer og små vaner over tid.'},
  saved:{title:'Lagret',label:'Lagret',icon:'bookmark',kinds:Object.keys(KINDS),add:'reminder',sub:'Bokmerker og historikk.'}
};
function matches(x){
  const q=query.trim().toLocaleLowerCase('nb');
  return PAGES[route].kinds.includes(x.kind)&&(route!=='saved'||isSaved(x.id))&&
    (!q||[x.title,x.detail,x.action||'',KINDS[x.kind],CATEGORIES[x.category]?.label||''].join(' ').toLocaleLowerCase('nb').includes(q));
}
function navHTML(){
  return Object.entries(PAGES).map(([id,p])=>'<button class="navbtn '+(id===route?'active':'')+'" data-route="'+id+'" '+(id===route?'aria-current="page"':'')+'>'+icon(p.icon)+'<span>'+esc(p.label)+'</span></button>').join('');
}
function navigate(id){
  if(!Object.hasOwn(PAGES,id))return;
  if(route!==id){route=id;query='';$('search').value='';if(location.hash!=='#'+id)location.hash=id;render();window.scrollTo(0,0)}
}
function readRoute(){
  const hash=location.hash.slice(1), id=Object.hasOwn(PAGES,hash)?hash:({today:'tips',explore:'tips',history:'saved'}[hash]||'compass');
  if(route!==id){route=id;query='';$('search').value='';window.scrollTo(0,0)}
  render();
}
function bookmark(id){
  return '<button class="iconbtn bookmark '+(isSaved(id)?'selected':'')+'" data-save="'+esc(id)+'" aria-label="'+(isSaved(id)?'Fjern fra lagret':'Lagre')+'" aria-pressed="'+isSaved(id)+'">'+icon('bookmark')+'</button>';
}
function itemRow(x){
  const id=esc(x.id), personal=['person','value','priority','reminder'].includes(x.kind);
  const done=isDone(x.id);
  return '<article class="entryrow">'+
    (x.kind==='habit'?'<button class="habitcheck '+(done?'selected':'')+'" data-done="'+id+'" aria-label="'+(done?'Angre dagens vane':'Marker vane som gjort i dag')+'" aria-pressed="'+done+'">'+(done?icon('check'):'')+'</button>':'')+
    '<div class="entrytext"><strong>'+esc(x.title)+'</strong>'+(x.detail?'<p>'+esc(x.detail)+'</p>':'')+
    (x.kind==='tip'&&x.action?'<p class="actiontext"><b>Prøv</b> '+esc(x.action)+'</p>':'')+
    (!personal&&x.kind==='tip'?'<span class="itemmeta">'+esc(CATEGORIES[x.category]?.label||'Hverdagsvaner')+'</span>':'')+
    '</div><div class="rowactions">'+
    (!personal?bookmark(x.id):'')+
    '<button class="editbtn" data-edit="'+id+'" aria-label="Endre '+id+'">Endre</button></div></article>';
}
function tipRow(x){
  const id=esc(x.id);
  return '<details class="tiprow" data-tip="'+id+'"><summary>'+esc(x.title)+'</summary><div class="tipbody">'+
    (x.detail?'<p>'+esc(x.detail)+'</p>':'')+
    (x.action?'<p class="actiontext"><b>'+(x.id.startsWith('perspective-')?'Over tid':'Prøv')+'</b> '+esc(x.action)+'</p>':'')+
    '<span class="itemmeta">'+esc(CATEGORIES[x.category]?.label||'Hverdagsvaner')+'</span>'+
    '<div class="tipactions">'+bookmark(x.id)+'<button class="editbtn" data-done="'+id+'">'+(isDone(x.id)?'Gjort i dag':'Marker som gjort')+'</button>'+
    '<button class="editbtn" data-edit="'+id+'">Endre</button></div></div></details>';
}
function groupCard(kind,items){
  if(!items.length)return '';
  return '<section class="groupcard"><div class="sectionhead"><h2>'+esc(KINDS[kind])+'</h2>'+
    '<button class="iconbtn addbtn" data-add="'+kind+'" aria-label="Legg til '+esc(KINDS[kind])+'">'+icon('plus')+'</button></div>'+
    items.map(kind==='tip'?tipRow:itemRow).join('')+'</section>';
}
function feedHTML(){
  const items=allItems().filter(matches);
  if(!items.length)return '<p class="emptyline">'+(query?'Ingen treff. Prøv et annet søk.':route==='saved'?'Ingen bokmerker ennå. Lagre et tips med bokmerket.':'Ingen notater her ennå. Trykk Legg til for å starte.')+'</p>';
  return PAGES[route].kinds.map(kind=>groupCard(kind,items.filter(x=>x.kind===kind))).join('');
}
function historyHTML(){
  const events=[...state.events].reverse().map(e=>({e,item:findItem(e.id)})).filter(x=>x.item);
  return events.length?events.map(({e,item})=>'<p class="historyline">'+esc(e.day)+' · '+esc(item.title)+'</p>').join(''):'<p class="emptyline">Ingen handlinger markert ennå.</p>';
}
function render(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  $('desktopnav').innerHTML=navHTML();$('bottomnav').innerHTML=navHTML();
  $('pagetitle').textContent=PAGES[route].title;$('pagesub').textContent=PAGES[route].sub;
  $('addpage').dataset.add=PAGES[route].add;$('addpage').hidden=route==='saved';
  const expanded=new Set([...document.querySelectorAll('details.tiprow[open]')].map(el=>el.dataset.tip));
  $('feed').innerHTML=feedHTML();
  document.querySelectorAll('details.tiprow').forEach(el=>{if(expanded.has(el.dataset.tip))el.open=true});
  $('historybody').innerHTML=historyHTML();$('history').hidden=route!=='saved';
  $('storagewarn').hidden=storageOK;
}
function openEditor(kind='reminder',id=null){
  const x=id?findItem(id):null;if(id&&!x)return;
  editing=id;$('itemform').reset();
  $('editorheading').textContent=x?'Endre innhold':'Legg til noe';
  $('itemkind').value=x?x.kind:(Object.hasOwn(KINDS,kind)?kind:'reminder');
  $('itemkind').disabled=!!x?.builtin;
  $('itemtitle').value=x?x.title:'';
  $('itemdetail').value=x?x.detail:'';
  $('itemaction').value=x?.action||'';
  $('itemcategory').value=x?.category||'hverdag';
  $('removeitem').hidden=!x;
  updateFields();$('editor').showModal();
}
function updateFields(){
  const tip=$('itemkind').value==='tip';
  $('tipfields').hidden=!tip;
  $('itemaction').required=tip;
  $('detaillabel').textContent=tip?'Forklaring':'Tekst / utdyping (valgfritt)';
}
function removeItem(id){
  const x=findItem(id);if(!x)return;
  if(x.builtin){state.hiddenTips.push(id);delete state.tipOverrides[id]}
  else{
    state.compass=state.compass.filter(t=>t.id!==id);state.extras=state.extras.filter(t=>t.id!==id);state.custom=state.custom.filter(t=>t.id!==id);
  }
  state.saved=state.saved.filter(t=>t!==id);state.events=state.events.filter(e=>e.id!==id);
}
$('itemkind').innerHTML=Object.entries(KINDS).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('');
$('itemcategory').innerHTML=Object.entries(CATEGORIES).map(([k,v])=>'<option value="'+k+'">'+esc(v.label)+'</option>').join('');
$('itemkind').addEventListener('change',updateFields);
$('itemform').addEventListener('submit',e=>{
  e.preventDefault();
  const kind=$('itemkind').value,title=$('itemtitle').value.trim(),detail=$('itemdetail').value.trim(),
    action=$('itemaction').value.trim(),category=$('itemcategory').value;
  if(!title||!Object.hasOwn(KINDS,kind)||(kind==='tip'&&(!action||!Object.hasOwn(CATEGORIES,category)))){toast('Fyll ut de påkrevde feltene.');return}
  const old=editing?findItem(editing):null;
  if(old?.builtin&&kind!=='tip'){toast('Ferdige tips kan redigeres som tips.');return}
  const id=editing||'personal-'+Date.now()+'-'+Math.random().toString(36).slice(2,10);
  if(old?.builtin){state.tipOverrides[id]={title,detail,action,category}}
  else{
    // Keep the original ID so bookmarks and history stay connected.
    state.compass=state.compass.filter(t=>t.id!==id);
    state.extras=state.extras.filter(t=>t.id!==id);
    state.custom=state.custom.filter(t=>t.id!==id);
    if(kind==='tip')state.custom.push({id,title,why:detail,action,category});
    else if(['person','value','priority','reminder'].includes(kind))state.compass.push({id,kind,title,detail});
    else state.extras.push({id,kind,title,detail});
  }
  $('editor').close();
  if(!editing || !PAGES[route].kinds.includes(kind)){
    const next=Object.keys(PAGES).find(k=>k!=='saved'&&PAGES[k].kinds.includes(kind))||'compass';
    query='';$('search').value='';navigate(next);
  }
  saveAndRender('Lagret');
});
$('removeitem').addEventListener('click',()=>{
  if(!editing||!confirm('Vil du slette dette innholdet?'))return;
  removeItem(editing);$('editor').close();saveAndRender('Slettet');
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.route){navigate(d.route)}
  else if(d.add){openEditor(d.add)}
  else if(d.edit){openEditor(null,d.edit)}
  else if(d.save){toggleSaved(d.save)}
  else if(d.done){toggleDone(d.done)}
  else if(d.close){$(d.close).close()}
});
$('search').addEventListener('input',e=>{query=e.target.value;$('feed').innerHTML=feedHTML()});
$('editor').addEventListener('click',e=>{
  if(e.target===$('editor')){const r=$('editor').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('editor').close()}
});
window.addEventListener('hashchange',readRoute);
readRoute();
setInterval(()=>{const day=localDay();if(day!==lastDay){lastDay=day;render()}},60000);
let lastDay=localDay();
if ('serviceWorker' in navigator && location.protocol==='https:') {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
