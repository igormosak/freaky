const bank={
flirt:[
{e:"💋",t:"Compliment with a twist",d:"Tell your partner what you find irresistible about them—then explain the moment you first noticed it.",min:1},
{e:"😉",t:"The slow-burn stare",d:"Hold eye contact for 30 seconds. No talking. Whoever laughs first gives the other a sincere compliment.",min:1},
{e:"🌹",t:"Recreate the spark",d:"Recreate the way you flirted when you first got together. Make it as charmingly awkward as you like.",min:2},
{e:"💌",t:"A secret invitation",d:"Whisper an idea for a date you'd love to go on. Your partner can accept, edit or invent a better one.",min:2},
{e:"✨",t:"One-minute charm offensive",d:"You have one minute to make your partner blush using only words. Keep it affectionate and respectful.",min:3}
],
dare:[
{e:"🎭",t:"The dramatic reunion",d:"Act out a wildly over-the-top reunion after being apart for a year. Give it your best soap-opera performance.",min:1},
{e:"💃",t:"Kitchen dance-off",d:"Choose a song and dance together until it ends. Bonus points for an unnecessarily dramatic finale.",min:1},
{e:"🎬",t:"Rom-com director",d:"One partner directs a 30-second romantic comedy scene. Swap roles for the sequel.",min:2},
{e:"🗝️",t:"Choose your adventure",d:"Offer two affectionate, comfortable surprises. Your partner chooses which one happens.",min:2},
{e:"🔥",t:"The bold invitation",d:"Invite your partner to plan a date-night surprise. Agree together on boundaries, budget and timing.",min:3}
],
connect:[
{e:"🖤",t:"The little things",d:"Name one small thing your partner does that makes you feel loved, even if they don't realise it.",min:1},
{e:"🌙",t:"A future snapshot",d:"Describe a perfect ordinary evening together five years from now. What details make it feel special?",min:1},
{e:"🫶",t:"Feel seen",d:"What helps you feel most understood when you've had a difficult day? Listen without fixing.",min:2},
{e:"💭",t:"A shared adventure",d:"Name an experience you'd love to try together. Make a tiny first step you could take this month.",min:2},
{e:"❤️",t:"The honest check-in",d:"Share one thing you'd like more of in your relationship. Ask what your partner would like, too.",min:3}
],
wild:[
{e:"🎲",t:"Mystery soundtrack",d:"Pick a song that sums up your relationship. Play 20 seconds and explain your choice.",min:1},
{e:"🕵️",t:"Two truths and a maybe",d:"Share two true things you'd love to do together and one ridiculous possibility. Guess each other's favourite.",min:1},
{e:"🌶️",t:"Spin the evening",d:"Take turns naming a date idea. You each get one veto, then choose the idea that excites you both.",min:2},
{e:"🎁",t:"The mystery menu",d:"Each write down one tiny treat, one affectionate gesture and one fun activity. Shuffle and pick one each.",min:2},
{e:"🚀",t:"Make a pact",d:"Invent a playful couple's tradition you'll try this week. Give it a name and a ridiculous secret handshake.",min:3}
]};
const $=id=>document.getElementById(id);
let mood='mix',heat=3,round=0,turn=0,last=-1,activePool=[],paused=false;
let custom=JSON.parse(localStorage.getItem('ad-custom')||'[]');
const names=['PLAYER ONE','PLAYER TWO'];
const labels={flirt:'FLIRT',dare:'DARE',connect:'GET CLOSER',wild:'WILDCARD',custom:'YOUR CHALLENGE'};
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');window.scrollTo(0,0)}
document.querySelectorAll('.mood').forEach(b=>b.onclick=()=>{document.querySelectorAll('.mood').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');mood=b.dataset.mood});
$('heat').oninput=e=>{heat=+e.target.value;$('heatName').textContent=['','SOFT · LEVEL 1','SPICY · LEVEL 2','WILD · LEVEL 3'][heat]};
function poolFor(){let p=[];if(mood==='mix')p=[...bank.flirt,...bank.dare,...bank.connect,...bank.wild];else if(mood==='custom')p=custom.map(t=>({e:'✍️',t,d:'Your custom challenge. Make it your own.',min:1}));else p=[...bank[mood]];return p.filter(x=>x.min<=heat)}
function draw(){activePool=poolFor();if(!activePool.length){$('challenge').textContent='Add a custom challenge to get started.';$('detail').textContent='Tap “Add a custom challenge” below.';return}
let i=Math.floor(Math.random()*activePool.length);if(activePool.length>1&&i===last)i=(i+1)%activePool.length;last=i;let p=activePool[i];round++;turn=(round-1)%2;
$('category').textContent=p.label||((mood==='mix')?'A LITTLE OF EVERYTHING':labels[mood]);$('who').textContent=names[turn];$('round').textContent=String(round).padStart(2,'0');$('tag').textContent='THE CHALLENGE';$('emoji').textContent=p.e;$('challenge').textContent=p.t;$('detail').textContent=p.d;$('heatTag').textContent='LEVEL '+heat;$('turnHint').textContent='Hand the phone to '+names[turn]+'. Both of you can pass.';
}
$('playBtn').onclick=()=>{round=0;last=-1;draw();show('play')};
$('doneBtn').onclick=draw;$('skipBtn').onclick=()=>{draw()};
$('addBtn').onclick=()=>{renderCustom();show('custom')};$('backBtn').onclick=()=>show('play');
$('saveCustom').onclick=()=>{let t=$('customText').value.trim();if(!t)return alert('Write a challenge first.');custom.push({text:t,type:$('customType').value});localStorage.setItem('ad-custom',JSON.stringify(custom));$('customText').value='';renderCustom();};
function renderCustom(){$('customList').innerHTML='';custom.forEach((c,i)=>{let div=document.createElement('div');div.className='customitem';let span=document.createElement('span');span.textContent=c.text;let del=document.createElement('button');del.textContent='Remove';del.onclick=()=>{custom.splice(i,1);localStorage.setItem('ad-custom',JSON.stringify(custom));renderCustom()};div.append(span,del);$('customList').append(div)});}
$('pauseBtn').onclick=()=>openModal('Pause & check in','Take a breath, get comfortable and agree whether you want to continue. You can stop the game at any time.');
$('helpBtn').onclick=()=>openModal('The only rule is mutual fun','This game is for consenting adults. Talk about boundaries before playing. Either person can pass, pause or stop—no explanation required. Never pressure, record or share private moments.');
function openModal(t,d){$('modalTitle').textContent=t;$('modalText').textContent=d;$('modal').showModal()}
$('closeModal').onclick=()=>$('modal').close();$('modalStay').onclick=()=>$('modal').close();$('modalHome').onclick=()=>{$('modal').close();show('home')};
renderCustom();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));