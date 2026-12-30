/* #thecut - the interactive cut-off line (v6.4). Loaded only on /thecut/, through "js:" in the page's front matter. */
{
const BANDS=[
 ["Outstanding","selfless, devout, admired by all"],
 ["Very good","generous, faithful, honest"],
 ["Good","decent, kind, keeps the law"],
 ["Average","mostly decent; some lies, a quick temper"],
 ["Below average","selfish, unfaithful, dishonest"],
 ["Bad","cruel, a thief, a bully"],
 ["Very wicked","murderer, abuser, tyrant"]];
const WL=(t,items)=>`<p class="wl-head"><b>${t}</b></p><dl class="wl">${items.map(i=>`<dt>${i[0]}</dt><dd>${i[1]}</dd>`).join('')}</dl>`;
const NT=['New Testament','the second part of the Bible, written after Jesus ascended to heaven.'];
const YM=`<details class="explainer"><summary><span class="long">Had he really kept the commandments?</span><span class="short">Had he really kept them?</span></summary><p>He truly believed he had kept God’s commandments, and the people around him thought so too. But he had kept them only on the outside. God’s law looks at the heart, not only at what we do. The very first of the Ten Commandments says, “Thou shalt have no other gods before me” (Exodus 20:3). When Jesus told him to sell what he had and give to the poor, it showed what really came first in his heart: “he was sad at that saying, and went away grieved: for he had great possessions” (Mark 10:22). Jesus then said, “how hard is it for them that trust in riches to enter into the kingdom of God!” (Mark 10:24).</p><p>Two ministers who wrote well-known explanations of the Bible a little over 300 years ago, William Burkitt and Matthew Henry, help us see what went wrong. Burkitt says the young man understood the commandments as the Pharisees did: as forbidding only the wrong act that others can see, and not the wrong desires of the heart. Henry says that people who do not see how far God’s law reaches think themselves in a better state than they really are. And Burkitt warns that it comes naturally to all of us to think too well of our own goodness before God, and that it is very dangerous to do so.</p><p>In the Bible we read of Paul, one of the first Christian leaders. Before he trusted in Christ he was Saul of Tarsus, one of the six people on this page. Henry points out that Paul once thought just as well of himself, until he saw how far God’s law reaches. Paul wrote, “For I was alive without the law once: but when the commandment came, sin revived, and I died” (Romans 7:9). That is, he once thought all was well between him and God. But when he saw that the commandment “Thou shalt not covet” (Romans 7:7) forbids even wrong desires, he saw his sin, and knew that he stood condemned. Henry adds that keeping clear of open, shameful sin had taken the young man further than many on the way to heaven, but it could not make him right with God.</p><p>Yet the young man was not despised. Mark tells us, “Then Jesus beholding him loved him” (Mark 10:21), and Henry notes how glad Christ is to see young people, and rich people, asking the way to heaven.</p>${WL('Words that may be new to you',[['Pharisees','a strict religious party in Jesus’ day, careful about outward rules.'],['Covet','to want something eagerly, especially something that belongs to someone else.'],['Kingdom of God','God’s rule over His people; to enter it is to be saved and belong to Him for ever.']])}</details><details class="explainer"><summary>Is it wrong to be rich?</summary><p>No. Being wealthy is not a sin in itself. In the Bible we read of Abraham, the forefather of the people of Israel, who “<em>was</em> very rich in cattle, in silver, and in gold” (Genesis 13:2). King David of Israel “died in a good old age, full of days, riches, and honour” (1 Chronicles 29:28). God Himself gave David’s son, King Solomon, “both riches, and honour” (1 Kings 3:13). In the New Testament we read of a man named Joseph from the town of Arimathaea, “a rich man” who was a follower of Jesus and gave his own new tomb for His burial (Matthew 27:57-60).</p><p>The danger is in how we hold our riches and what we do with them. God’s word says, “if riches increase, set not your heart <em>upon them</em>” (Psalm 62:10). It tells the rich not to “trust in uncertain riches, but in the living God,” and to “do good,” being “ready to distribute” (1 Timothy 6:17-18). That was the young man’s trouble: his riches had become his god. As Jesus said, “Ye cannot serve God and mammon” (Matthew 6:24).</p>${WL('Words that may be new to you',[['Mammon','money and possessions, treated as a master to serve.'],NT])}</details>`;
const PEOPLE=[
 {band:0,side:"L",outcome:"Not justified (Luke 18:14)",name:"The Pharisee",dnote:"That is, he went home without being made right with God.",sideText:"on the left, unrepentant, not trusting in Christ",note:"A strict religious leader in Jesus’ day, who fasted, prayed and gave a tenth of all he had, but who trusted in himself that he was righteous (Luke 18:9).",ref:"Luke 18:9-14",key:"Luke 18:11",kv:"The Pharisee stood and prayed thus with himself, God, I thank thee, that I am not as other men <em>are</em>, extortioners, unjust, adulterers, or even as this publican.",
  v:["And he spake this parable unto certain which trusted in themselves that they were righteous, and despised others:","Two men went up into the temple to pray; the one a Pharisee, and the other a publican.","The Pharisee stood and prayed thus with himself, God, I thank thee, that I am not as other men <em>are</em>, extortioners, unjust, adulterers, or even as this publican.","I fast twice in the week, I give tithes of all that I possess.","And the publican, standing afar off, would not lift up so much as <em>his</em> eyes unto heaven, but smote upon his breast, saying, God be merciful to me a sinner.","I tell you, this man went down to his house justified <em>rather</em> than the other: for every one that exalteth himself shall be abased; and he that humbleth himself shall be exalted."]},
 {band:1,side:"L",outcome:"Went away grieved (Mark 10:22)",name:"The rich young ruler",sideText:"on the left, unrepentant, trusting in his riches",note:"A respected young man who thought he had kept the commandments from his youth, but whose trust was really in his riches, so he went away from Jesus grieved.",extra:YM,ref:"Mark 10:17-22",key:"Mark 10:20",kv:"And he answered and said unto him, Master, all these have I observed from my youth.",
  v:["And when he was gone forth into the way, there came one running, and kneeled to him, and asked him, Good Master, what shall I do that I may inherit eternal life?","And Jesus said unto him, Why callest thou me good? <em>there is</em> none good but one, <em>that is</em>, God.","Thou knowest the commandments, Do not commit adultery, Do not kill, Do not steal, Do not bear false witness, Defraud not, Honour thy father and mother.","And he answered and said unto him, Master, all these have I observed from my youth.","Then Jesus beholding him loved him, and said unto him, One thing thou lackest: go thy way, sell whatsoever thou hast, and give to the poor, and thou shalt have treasure in heaven: and come, take up the cross, and follow me.","And he was sad at that saying, and went away grieved: for he had great possessions."]},
 {band:2,side:"L",outcome:"In the gall of bitterness, and <em>in</em> the bond of iniquity (Acts 8:23)",name:"Simon of Samaria",dnote:"That is, Simon’s heart was still full of sin, as bitter as gall (a bitter poison), and he was still held fast by it, like a prisoner in chains.",sideText:"on the left, unrepentant, not trusting in Christ",note:"A man in Samaria who had long practised sorcery, then professed to believe, was baptised, and kept close to Philip the evangelist. But he offered the apostles money for the power to give the Holy Ghost. The Bible does not tell us what became of him.",ref:"Acts 8:14-25",key:"Acts 8:20",kv:"But Peter said unto him, Thy money perish with thee, because thou hast thought that the gift of God may be purchased with money.",
  v:["Now when the apostles which were at Jerusalem heard that Samaria had received the word of God, they sent unto them Peter and John:","Who, when they were come down, prayed for them, that they might receive the Holy Ghost:","(For as yet he was fallen upon none of them: only they were baptized in the name of the Lord Jesus.)","Then laid they <em>their</em> hands on them, and they received the Holy Ghost.","And when Simon saw that through laying on of the apostles’ hands the Holy Ghost was given, he offered them money,","Saying, Give me also this power, that on whomsoever I lay hands, he may receive the Holy Ghost.","But Peter said unto him, Thy money perish with thee, because thou hast thought that the gift of God may be purchased with money.","Thou hast neither part nor lot in this matter: for thy heart is not right in the sight of God.","Repent therefore of this thy wickedness, and pray God, if perhaps the thought of thine heart may be forgiven thee.","For I perceive that thou art in the gall of bitterness, and <em>in</em> the bond of iniquity.","Then answered Simon, and said, Pray ye to the Lord for me, that none of these things which ye have spoken come upon me.","And they, when they had testified and preached the word of the Lord, returned to Jerusalem, and preached the gospel in many villages of the Samaritans."]},
 {band:4,side:"R",outcome:"Justified (Luke 18:14)",name:"The publican",dnote:"That is, he went home made right with God, his sins forgiven.",sideText:"on the right, repentant, trusting in God’s mercy",note:"A tax collector working for Rome; such men were often cheats, and were despised.",ref:"Luke 18:9-14",key:"Luke 18:13",kv:"And the publican, standing afar off, would not lift up so much as <em>his</em> eyes unto heaven, but smote upon his breast, saying, God be merciful to me a sinner.",
  v:["And he spake this parable unto certain which trusted in themselves that they were righteous, and despised others:","Two men went up into the temple to pray; the one a Pharisee, and the other a publican.","The Pharisee stood and prayed thus with himself, God, I thank thee, that I am not as other men <em>are</em>, extortioners, unjust, adulterers, or even as this publican.","I fast twice in the week, I give tithes of all that I possess.","And the publican, standing afar off, would not lift up so much as <em>his</em> eyes unto heaven, but smote upon his breast, saying, God be merciful to me a sinner.","I tell you, this man went down to his house justified <em>rather</em> than the other: for every one that exalteth himself shall be abased; and he that humbleth himself shall be exalted."]},
 {band:5,side:"R",outcome:"With Christ in paradise (Luke 23:43)",name:"The dying thief",dnote:"That is, he was with Christ in heaven from that very day.",sideText:"on the right, repentant, trusting in Christ",note:"A criminal crucified beside Jesus, who turned to Him in his last hours.",ref:"Luke 23:32-43",key:"Luke 23:42",kv:"And he said unto Jesus, Lord, remember me when thou comest into thy kingdom.",
  v:["And there were also two other, malefactors, led with him to be put to death.","And when they were come to the place, which is called Calvary, there they crucified him, and the malefactors, one on the right hand, and the other on the left.","Then said Jesus, Father, forgive them; for they know not what they do. And they parted his raiment, and cast lots.","And the people stood beholding. And the rulers also with them derided <em>him</em>, saying, He saved others; let him save himself, if he be Christ, the chosen of God.","And the soldiers also mocked him, coming to him, and offering him vinegar,","And saying, If thou be the king of the Jews, save thyself.","And a superscription also was written over him in letters of Greek, and Latin, and Hebrew, THIS IS THE KING OF THE JEWS.","And one of the malefactors which were hanged railed on him, saying, If thou be Christ, save thyself and us.","But the other answering rebuked him, saying, Dost not thou fear God, seeing thou art in the same condemnation?","And we indeed justly; for we receive the due reward of our deeds: but this man hath done nothing amiss.","And he said unto Jesus, Lord, remember me when thou comest into thy kingdom.","And Jesus said unto him, Verily I say unto thee, To day shalt thou be with me in paradise."]},
 {band:6,side:"R",outcome:"Chief of sinners, yet saved (1 Timothy 1:15)",name:"Saul of Tarsus",dnote:"That is, God forgave him and rescued him from the punishment his sins deserved.",sideText:"on the right, repentant, trusting in Christ",note:"He hunted down Christians and voted for their deaths, before Christ met him; afterwards known as the apostle Paul.",ref:"Acts 26:9-11",key:"Acts 26:10",kv:"Which thing I also did in Jerusalem: and many of the saints did I shut up in prison, having received authority from the chief priests; and when they were put to death, I gave my voice against <em>them</em>.",
  v:["I verily thought with myself, that I ought to do many things contrary to the name of Jesus of Nazareth.","Which thing I also did in Jerusalem: and many of the saints did I shut up in prison, having received authority from the chief priests; and when they were put to death, I gave my voice against <em>them</em>.","And I punished them oft in every synagogue, and compelled <em>them</em> to blaspheme; and being exceedingly mad against them, I persecuted <em>them</em> even unto strange cities."]}];
const $=id=>document.getElementById(id);
const app=$('app'),sec=$('sec'),wrap=$('cwrap'),panel=$('panel');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let stage=1,cut=3,timers=[],tearPts=[];

const lab=(b,c)=>`<div class="lab ${c}"><b>${b[0]}</b><span>${b[1]}</span></div>`;
const tableHTML=BANDS.map(b=>`<div class="row">${lab(b,'whole')}${lab(b,'L')}${lab(b,'R')}</div>`).join('');
wrap.innerHTML=`<div class="table orig" id="orig">${tableHTML}</div>
<div class="over" id="over"><div class="hline" id="hline"><span class="chip up" id="cUp">&#8593; Heaven</span><span class="chip down" id="cDn">&#8595; Hell</span><button class="handle" id="handle" aria-label="Your line: drag it, or use the up and down arrow keys">&#8597;</button></div></div>`;
const orig=$('orig'),over=$('over'),hline=$('hline'),handle=$('handle');
// The six people, in pairs across God's line (#pairs, v7.19.0): Pharisee and publican, young ruler and dying thief, Simon and Saul.
// Each card shows one key verse (key/kv); the whole account (ref/v) is in a section the reader can open (v7.19.1: the Pharisee and the publican both give Luke 18:9-14).
const verse=(t,r)=>`<blockquote>${t}<cite>${r}, <span class="kjv">KJV</span></cite></blockquote>`;
// the whole passage (v7.20.0): one verse to a line with its number, as in the Gospels (p.gv, span.vn); v is a list of verses starting at the first verse of ref
const passage=p=>{const n=+p.ref.split(':')[1].split('-')[0];return `<blockquote>${p.v.map((t,i)=>`<p class="gv"><span class="vn">${n+i}</span> ${t}</p>`).join('')}<cite>${p.ref}, <span class="kjv">KJV</span></cite></blockquote>`};
const card=p=>`<article class="card ${p.side==='L'?'onleft':'onright'}"><span class="glabel ctag">${p.side==='L'?'Left':'Right'} of God’s line</span><h4>${p.name}</h4><p class="rank">To many: ${BANDS[p.band][0]}.</p><p class="side"><b>But in God’s eyes:</b> ${p.sideText.replace(/^on the (left|right), /,'')}.</p><p>${p.note}</p>${p.extra||''}${p.key?verse(p.kv,p.key)+`<details class="explainer whole"><summary>Read the whole passage</summary>${passage(p)}</details>`:passage(p)}<p class="dest">${p.outcome}</p>${p.dnote?`<p class="dnote">${p.dnote}</p>`:''}</article>`;
{const Ls=PEOPLE.filter(p=>p.side==='L'),Rs=PEOPLE.filter(p=>p.side==='R');$('pairs').insertAdjacentHTML('beforeend',Ls.map((p,i)=>card(p)+card(Rs[i])).join(''))}

const rows=()=>[...orig.querySelectorAll('.row')];
const bounds=()=>{const t=orig.getBoundingClientRect().top;return [0,...rows().map(r=>r.getBoundingClientRect().bottom-t)]};
function placeLine(){
 hline.style.transform=`translateY(${bounds()[cut]}px)`;
 $('cUp').style.display=cut===0?'none':'';$('cDn').style.display=cut===7?'none':'';
}
function describe(c){
 if(c===0)return "Your line: no one goes to heaven.";
 if(c===7)return "Your line: everyone goes to heaven.";
 return `Your line: Heaven for ${BANDS[0][0]}${c>1?' to '+BANDS[c-1][0]:''}; hell for ${BANDS[c][0]}${c<6?' to '+BANDS[6][0]:''}.`;
}
function render(){
 if(stage===1)panel.innerHTML=`<p class="step">Step 1 of 2</p><p class="intro">Here are seven levels of people, from the best to the worst. Move the line to where you think God makes the cut: everyone above it goes to heaven, everyone below it goes to hell. Tap a level, or drag the round handle.</p><p class="readout" id="readout">${describe(cut)}</p><div class="btns"><button class="go" id="next">This is my line</button></div>`;
 if(stage===2)panel.innerHTML=`<p class="step">Step 2 of 2</p><p class="readout">${describe(cut)}</p><p>Now see where God draws His.</p><div class="btns"><button class="go" id="next">Now see God’s line</button><button class="go alt" id="back">Move my line</button></div>`;
 over.classList.toggle('locked',stage===2);
 const n=$('next'),b=$('back');
 if(n)n.onclick=()=>{if(stage===1){stage=2;render()}else reveal()};
 if(b)b.onclick=()=>{stage=1;render()};
 placeLine();
}
function setFromY(y){
 if(stage!==1)return;
 const b=bounds();let best=0;b.forEach((v,i)=>{if(Math.abs(v-y)<Math.abs(b[best]-y))best=i});
 if(best!==cut){cut=best;placeLine();const r=$('readout');if(r)r.textContent=describe(cut)}
}
const yOf=e=>e.clientY-orig.getBoundingClientRect().top;
over.addEventListener('click',e=>{if(e.target===over)setFromY(yOf(e))});
let drag=false;
handle.addEventListener('pointerdown',e=>{if(stage!==1)return;drag=true;handle.setPointerCapture(e.pointerId);e.preventDefault()});
handle.addEventListener('pointermove',e=>{if(drag)setFromY(yOf(e))});
handle.addEventListener('pointerup',()=>drag=false);
handle.addEventListener('pointercancel',()=>drag=false);
handle.addEventListener('keydown',e=>{
 if(stage===1&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();cut=Math.max(0,Math.min(7,cut+(e.key==='ArrowUp'?-1:1)));placeLine();const r=$('readout');if(r)r.textContent=describe(cut)}
});

/* ---- The reveal: remove the line, tear the table, part the halves, draw God's line ---- */
function makeTear(){
 const n=22;tearPts=[];
 for(let i=0;i<=n;i++){const r=Math.sin(i*12.9898)*43758.5453;tearPts.push({f:i/n,u:(i===0||i===n)?0:((r-Math.floor(r))*2-1)})}
}
function tearGeom(){
 const W=orig.offsetWidth,H=orig.offsetHeight,c=W/2,amp=Math.min(11,W*.017); // a gentler tear on narrow charts (about 6px on phones), 11px on wide ones
 return {W,H,pts:tearPts.map(p=>[c+p.u*amp,p.f*H])};
}
function clipHalves(){
 const {W,H,pts}=tearGeom(),s=pts.map(p=>`${p[0]}px ${p[1]}px`).join(',');
 const L=wrap.querySelector('.half.left'),R=wrap.querySelector('.half.right');
 if(L)L.style.clipPath=`polygon(-20px -20px,${s},-20px ${H+20}px)`;
 if(R)R.style.clipPath=`polygon(${W+20}px -20px,${s},${W+20}px ${H+20}px)`;
 const d='M'+pts.map(p=>p.join(' ')).join(' L');
 wrap.querySelectorAll('.tear,.edge').forEach(svg=>{svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.querySelector('path').setAttribute('d',d)});
 placeDivider();
}
function placeDivider(){
 const r=wrap.getBoundingClientRect(),s=sec.getBoundingClientRect(),x=r.left+r.width/2-s.left;
 $('vline').style.left=x+'px';$('roundel').style.left=x+'px';
}
const at=(ms,f)=>timers.push(setTimeout(f,still?0:ms));
function reveal(){
 stage=3;makeTear();
 over.classList.add('gone');
 sec.classList.add('reveal');
 const g=Math.max(8,Math.min(22,(sec.clientWidth-wrap.offsetWidth)/2-5));
 wrap.style.setProperty('--g',g+'px');sec.style.setProperty('--g',g+'px');
 sec.scrollIntoView({behavior:still?'auto':'smooth',block:'start'});
 // the tear runs from top to bottom
 at(700,()=>{
  wrap.insertAdjacentHTML('beforeend',`<svg class="tear" preserveAspectRatio="none" aria-hidden="true"><path/></svg>`);
  clipHalves();
  const p=wrap.querySelector('.tear path'),len=p.getTotalLength();
  p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
  p.getBoundingClientRect();
  p.style.transition=still?'none':'stroke-dashoffset 1.4s cubic-bezier(.5,0,.6,1)';p.style.strokeDashoffset=0;
 });
 // the two halves come apart
 at(2250,()=>{
  for(const side of ['left','right']){const h=orig.cloneNode(true);h.removeAttribute('id');h.classList.remove('orig');h.classList.add('half',side);h.setAttribute('aria-hidden','true');h.insertAdjacentHTML('beforeend','<svg class="edge" preserveAspectRatio="none"><path/></svg>');wrap.appendChild(h)}
  wrap.querySelector('.tear').remove();wrap.classList.add('torn');clipHalves();
  wrap.querySelector('.half.left').getBoundingClientRect();
  wrap.querySelector('.half.left').style.transform=`translateX(${-g}px)`;
  wrap.querySelector('.half.right').style.transform=`translateX(${g}px)`;
 });
 at(3200,()=>wrap.querySelectorAll('.half').forEach(h=>h.classList.add('formed')));
 // God's line, top of the screen to the bottom
 at(3500,()=>{placeDivider();sec.classList.add('drawn')});
 at(5100,()=>$('srL').classList.add('on'));
 at(5600,()=>$('stL').classList.add('on'));
 at(6400,()=>$('srR').classList.add('on'));
 at(6900,()=>$('stR').classList.add('on'));
 at(7800,()=>$('ftL').classList.add('on'));
 at(8500,()=>$('ftR').classList.add('on'));
 at(9300,()=>{$('after').classList.add('on');app.classList.add('revealed')});
}
function reset(){
 timers.forEach(clearTimeout);timers=[];stage=1;cut=3;
 wrap.querySelectorAll('.half,.tear').forEach(el=>el.remove());
 wrap.classList.remove('torn');over.classList.remove('gone');
 sec.classList.remove('reveal','drawn');app.classList.remove('revealed');
 document.querySelectorAll('.stamp,.foot,.after').forEach(el=>el.classList.remove('on'));
 render();sec.scrollIntoView({behavior:'smooth',block:'start'});
}
$('again').onclick=reset;
$('readon').onclick=()=>$('truth').scrollIntoView({behavior:'smooth',block:'start'});
const ro=new ResizeObserver(()=>{stage===3?clipHalves():placeLine()});ro.observe(wrap);ro.observe(sec);
render();
}
