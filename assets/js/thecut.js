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
const NT=['New Testament','the second part of the Bible, written after Jesus came.'];
const YM=`<details class="explainer"><summary>Tap or click here: had he really kept the commandments?</summary><p>He truly believed he had kept God’s commandments, and the people around him thought so too. But he had kept them only on the outside. God’s law looks at the heart, not only at what we do. The very first of the Ten Commandments says, “Thou shalt have no other gods before me” (Exodus 20:3). When Jesus told him to sell what he had and give to the poor, it showed what really came first in his heart: “he was sad at that saying, and went away grieved: for he had great possessions” (Mark 10:22). Jesus then said, “how hard is it for them that trust in riches to enter into the kingdom of God!” (Mark 10:24).</p><p>Two well-known Bible teachers from over 300 years ago explain it like this.</p><blockquote><p>This assertion of the young man might be very true, according to the Pharisees’ sense and interpretation of the law, which condemned only the gross outward act, not the inward lust and motion of the heart. An outside obedience to the law this young man had performed; this made him think well of himself, and conclude the goodness of his own condition.</p><p>Learn hence, How prone men are to think the best of themselves, and to have too high an opinion of their own goodness and righteousness before God: All these things have I kept from my youth. It is a natural corruption in men to think too well of themselves, and of their own goodness and righteousness before God; but it is very dangerous and fatal so to do.</p><cite>William Burkitt (1650-1703), Expository Notes on the New Testament, on Mark 10:19</cite></blockquote><blockquote><p>The young man bid fair for heaven, having been free from any open gross violations of the divine commands. Thus far he was able to say in some measure (Mark 10:20), Master, all these have I observed from my youth. He thought he had, and his neighbours thought so too. Note, Ignorance of the extent and spiritual nature of the divine law, makes people think themselves in a better condition than they really are. Paul was alive without the law. But when he saw that to be spiritual, he saw himself to be carnal, Romans 7:9, 14. However, he that could say he was free from scandalous sin, went further than many in the way to eternal life. But though we know nothing by ourselves, yet are we not thereby justified. 1 Corinthians 4:4.</p><p>Christ had a kindness for him; Jesus, beholding him, loved him, Mark 10:21. He was pleased to find that he had lived inoffensively, and pleased to see that he was inquisitive how to live better than so. Christ particularly loves to see young people, and rich people, asking the way to heaven, with their faces thitherward.</p><cite>Matthew Henry (1662-1714), Commentary on the Whole Bible, on Mark 10:17-31</cite></blockquote>${WL('Words that may be new to you',[['Pharisees','a strict religious party in Jesus’ day, careful about outward rules.'],['The law','God’s commandments.'],['Righteousness','being right with God; goodness that God accepts.'],['Bid fair for heaven','seemed well on the way to heaven.'],['Paul','one of the first Christian leaders, who wrote much of the New Testament; before he trusted in Christ he was a strict Pharisee.'],['Carnal','ruled by our sinful nature, not by God’s Spirit.'],['Scandalous sin','open, shameful wrongdoing that others can see.'],['Justified','declared right in God’s sight.'],['Thitherward','towards it (here, towards heaven).'],NT])}</details><details class="explainer"><summary>Tap or click here: is it wrong to be rich?</summary><p>No. Being wealthy is not a sin in itself. In the Bible we read of Abraham, the forefather of the people of Israel, who “<em>was</em> very rich in cattle, in silver, and in gold” (Genesis 13:2). King David of Israel “died in a good old age, full of days, riches, and honour” (1 Chronicles 29:28). God Himself gave David’s son, King Solomon, “both riches, and honour” (1 Kings 3:13). In the New Testament we read of a man named Joseph from the town of Arimathaea, “a rich man” who was a follower of Jesus and gave his own new tomb for His burial (Matthew 27:57-60).</p><p>The danger is in how we hold our riches and what we do with them. God’s word says, “if riches increase, set not your heart <em>upon them</em>” (Psalm 62:10). It tells the rich not to “trust in uncertain riches, but in the living God,” and to “do good,” being “ready to distribute” (1 Timothy 6:17-18). That was the young man’s trouble: his riches had become his god. As Jesus said, “Ye cannot serve God and mammon” (Matthew 6:24).</p>${WL('Words that may be new to you',[['Mammon','money and possessions, treated as a master to serve.'],NT])}</details>`;
const PEOPLE=[
 {band:0,side:"L",outcome:"Not justified (Luke 18:14)",name:"The Pharisee",dnote:"That is, he went home without being made right with God.",sideText:"on the left, unrepentant, not trusting in Christ",note:"A strict religious leader in Jesus’ day, who fasted, prayed and gave a tenth of all he had, but who trusted in himself that he was righteous (Luke 18:9).",ref:"Luke 18:11-12",
  v:"The Pharisee stood and prayed thus with himself, God, I thank thee, that I am not as other men <em>are</em>, extortioners, unjust, adulterers, or even as this publican. I fast twice in the week, I give tithes of all that I possess."},
 {band:1,side:"L",outcome:"Went away grieved (Mark 10:22)",name:"The rich young ruler",sideText:"on the left, unrepentant, trusting in his riches",note:"A respected young man who thought he had kept the commandments from his youth, but whose trust was really in his riches, so he went away from Jesus grieved.",extra:YM,ref:"Mark 10:20-24",
  v:"And he answered and said unto him, Master, all these have I observed from my youth. Then Jesus beholding him loved him, and said unto him, One thing thou lackest: go thy way, sell whatsoever thou hast, and give to the poor, and thou shalt have treasure in heaven: and come, take up the cross, and follow me. And he was sad at that saying, and went away grieved: for he had great possessions. And Jesus looked round about, and saith unto his disciples, How hardly shall they that have riches enter into the kingdom of God! And the disciples were astonished at his words. But Jesus answereth again, and saith unto them, Children, how hard is it for them that trust in riches to enter into the kingdom of God!"},
 {band:2,side:"L",outcome:"In the gall of bitterness, and <em>in</em> the bond of iniquity (Acts 8:23)",name:"Simon of Samaria",dnote:"That is, Simon’s heart was still full of sin, as bitter as gall (a bitter poison), and he was still held fast by it, like a prisoner in chains.",sideText:"on the left, unrepentant, not trusting in Christ",note:"A man in Samaria who had long practised sorcery, then professed to believe, was baptised, and kept close to Philip the evangelist. But he offered the apostles money for the power to give the Holy Ghost. The Bible does not tell us what became of him.",ref:"Acts 8:18-23",
  v:"And when Simon saw that through laying on of the apostles’ hands the Holy Ghost was given, he offered them money, Saying, Give me also this power, that on whomsoever I lay hands, he may receive the Holy Ghost. But Peter said unto him, Thy money perish with thee, because thou hast thought that the gift of God may be purchased with money. Thou hast neither part nor lot in this matter: for thy heart is not right in the sight of God. Repent therefore of this thy wickedness, and pray God, if perhaps the thought of thine heart may be forgiven thee. For I perceive that thou art in the gall of bitterness, and <em>in</em> the bond of iniquity."},
 {band:4,side:"R",outcome:"Justified (Luke 18:14)",name:"The publican",dnote:"That is, he went home made right with God, his sins forgiven.",sideText:"on the right, repentant, trusting in God’s mercy",note:"A tax collector working for Rome; such men were often cheats, and were despised.",ref:"Luke 18:13-14",
  v:"And the publican, standing afar off, would not lift up so much as <em>his</em> eyes unto heaven, but smote upon his breast, saying, God be merciful to me a sinner. I tell you, this man went down to his house justified <em>rather</em> than the other: for every one that exalteth himself shall be abased; and he that humbleth himself shall be exalted."},
 {band:5,side:"R",outcome:"With Christ in paradise (Luke 23:43)",name:"The dying thief",dnote:"That is, he was with Christ in heaven from that very day.",sideText:"on the right, repentant, trusting in Christ",note:"A criminal crucified beside Jesus, who turned to Him in his last hours.",ref:"Luke 23:42-43",
  v:"And he said unto Jesus, Lord, remember me when thou comest into thy kingdom. And Jesus said unto him, Verily I say unto thee, To day shalt thou be with me in paradise."},
 {band:6,side:"R",outcome:"Chief of sinners, yet saved (1 Timothy 1:15)",name:"Saul of Tarsus",dnote:"That is, God forgave him and rescued him from the punishment his sins deserved.",sideText:"on the right, repentant, trusting in Christ",note:"He hunted down Christians and voted for their deaths, before Christ met him; afterwards known as the apostle Paul.",ref:"Acts 26:10",
  v:"Which thing I also did in Jerusalem: and many of the saints did I shut up in prison, having received authority from the chief priests; and when they were put to death, I gave my voice against <em>them</em>."}];
const $=id=>document.getElementById(id);
const app=$('app'),sec=$('sec'),wrap=$('cwrap'),panel=$('panel');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let stage=1,cut=3,timers=[],tearPts=[];

const lab=(b,c)=>`<div class="lab ${c}"><b>${b[0]}</b><span>${b[1]}</span></div>`;
const tableHTML=BANDS.map(b=>`<div class="row">${lab(b,'whole')}${lab(b,'L')}${lab(b,'R')}</div>`).join('');
wrap.innerHTML=`<div class="table orig" id="orig">${tableHTML}</div>
<div class="over" id="over"><div class="hline" id="hline"><span class="chip up" id="cUp">&#8593; Heaven</span><span class="chip down" id="cDn">&#8595; Hell</span><button class="handle" id="handle" aria-label="Your line: drag it, or use the up and down arrow keys">&#8597;</button></div></div>`;
const orig=$('orig'),over=$('over'),hline=$('hline'),handle=$('handle');
// The six people, in two groups: left of God's line (#cardsL), then right (#cardsR).
// The quotation and its tag share the card's last row (.qt), so each tag sits directly under its own quotation.
const card=p=>`<article class="card"><h4>${p.name}</h4><p class="rank">To many: ${BANDS[p.band][0]}.</p><p class="side"><b>But in God’s eyes:</b> ${p.sideText.replace(/^on the (left|right), /,'')}.</p><p>${p.note}</p><div class="qt">${p.extra||''}<blockquote>${p.v}<cite>${p.ref}, <span class="kjv">KJV</span></cite></blockquote><p class="dest">${p.outcome}</p>${p.dnote?`<p class="dnote">${p.dnote}</p>`:''}</div></article>`;
for(const s of ['L','R'])$('cards'+s).innerHTML=PEOPLE.filter(p=>p.side===s).map(card).join('');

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
 for(let i=0;i<=n;i++){const r=Math.sin(i*12.9898)*43758.5453;tearPts.push({f:i/n,dx:(i===0||i===n)?0:((r-Math.floor(r))*2-1)*11})}
}
function tearGeom(){
 const W=orig.offsetWidth,H=orig.offsetHeight,c=W/2;
 return {W,H,pts:tearPts.map(p=>[c+p.dx,p.f*H])};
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
