const cases = portfolioCases;
(()=>{
const root=document.getElementById('radar'),ns='http://www.w3.org/2000/svg';
const colors=cases.map(item=>item.color);
const labels=[['Technical','domain depth'],['Systems &','ecosystem breadth'],['Cross-functional','impact'],['UXR roadmapping','& triangulation'],['Methodological','rigor']];
const meanings=['Understand the mechanisms. Find the hidden constraint.','Look across boundaries. Find what falls between them.','Make the evidence clear enough to change a decision.','Build the evidence the decision needs, within the constraints.','Make each method—and each claim—fit the question.'];
const pt=(i,r)=>[270+Math.cos(-Math.PI/2+i*Math.PI*2/5)*r,225+Math.sin(-Math.PI/2+i*Math.PI*2/5)*r];
// Keep multiline labels in their own space above the side vertices.
const labelPositions = [[270,45],[456,133],[381,393],[154,393],[80,133]];
function el(tag,attrs,text){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(text)e.textContent=text;return e}
for(let l=1;l<=4;l++)root.append(el('polygon',{points:labels.map((_,i)=>pt(i,l*35).join(',')).join(' '),fill:'none',stroke:'#c1cbb8',class:'radar-ring'}));
labels.forEach((lines,i)=>{let p=pt(i,140);root.append(el('line',{x1:270,y1:225,x2:p[0],y2:p[1],stroke:'#a2b28f',class:'radar-axis'}));p=labelPositions[i];const t=el('text',{x:p[0],y:p[1],'text-anchor':'middle',class:'radar-label'});lines.forEach((line,j)=>t.append(el('tspan',{x:p[0],dy:j?20:0},line)));root.append(t)});
let active=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,introRunning=false;const shapes=[];
cases.forEach((c,i)=>{const shape=el('polygon',{points:c.scores.map((v,j)=>pt(j,v*35).join(',')).join(' '),fill:colors[i],stroke:colors[i],'stroke-width':2,'fill-opacity':.03,class:'shape',tabindex:0,role:'button','aria-label':'Select '+c.title});shape.addEventListener('click',()=>{paused=true;select(i)});shape.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();paused=true;select(i)}});root.append(shape);shapes.push(shape);const button=document.createElement('button');button.className='choice';button.type='button';button.style.setProperty('--case-color',colors[i]);button.setAttribute('aria-label','Case '+(i+1)+' of '+cases.length+': '+c.title);button.title=c.tag+' · '+c.title;button.innerHTML='<span aria-hidden="true" class="case-dot"></span>';button.addEventListener('click',()=>{paused=true;select(i)});document.getElementById('choices').append(button)});
const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
const pauseIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>';
function playbackButton(button,isPaused,noun){button.innerHTML=isPaused?playIcon:pauseIcon;const label=(isPaused?'Resume ':'Pause ')+noun;button.setAttribute('aria-label',label);button.title=label;}
let lastSelection=Date.now(),hasSelection=false;
const featured=document.getElementById('featured');let hovering=false;
featured.innerHTML='<div class="featured-copy"></div><a class="case-read" href="">Read case</a>';
const featureCopy=featured.querySelector('.featured-copy'),caseLink=featured.querySelector('.case-read');
function highlights(item) {
  const list = document.createElement('span');
  list.className = 'case-highlights';
  list.style.setProperty('--case-color',item.color);
  for (const text of item.highlights) {
    const label = document.createElement('span');
    label.textContent = text;
    list.append(label);
  }
  return list;
}
function select(i){
 const previous=active;lastSelection=Date.now();active=i;
 shapes.forEach((s,j)=>{s.setAttribute('opacity',j===i?1:.28);s.setAttribute('fill-opacity',j===i?.2:.025);s.setAttribute('stroke-width',j===i?2.5:1);s.setAttribute('aria-pressed',String(j===i))});
 document.querySelectorAll('.choice').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const c=cases[i];featureCopy.innerHTML='<p class="eyebrow">'+c.tag+'</p><h2>'+c.title+'</h2><p class="lead">'+c.summary+'</p>';
 featureCopy.querySelector("h2").after(highlights(c));
 caseLink.href=c.href;caseLink.setAttribute('aria-label','Read case: '+c.title);
 featureCopy.getAnimations().forEach(a=>a.cancel());
 if(hasSelection&&previous!==i){const direction=i===(previous+1)%cases.length?1:i<previous?-1:1;featureCopy.animate([{opacity:0,transform:'translateX('+direction*28+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:500,easing:'cubic-bezier(.22,1,.36,1)'});}
 hasSelection=true;
}
function stopRotation(){paused=true}
const work = document.getElementById('work');
let swipeStart, suppressClick = false;
work.addEventListener('touchstart', e => {
 suppressClick = false;
 swipeStart = innerWidth<=760 && e.touches.length === 1 && !e.target.closest('button,dialog') ? e.touches[0] : null;
 if(swipeStart) lastSelection = Date.now();
}, {passive:true});
work.addEventListener('touchcancel', () => swipeStart = null);
work.addEventListener('touchend', e => {
 const start = swipeStart;
 swipeStart = null;
 if(innerWidth>760 || !start || e.touches.length) return;
 const end = e.changedTouches[0], dx = end.clientX-start.clientX;
 if(Math.abs(dx)<42 || Math.abs(dx)<1.5*Math.abs(end.clientY-start.clientY)) return;
 if(e.cancelable) e.preventDefault();
 suppressClick = true;
 stopRotation();
 select((active+(dx<0 ? 1 : -1)+cases.length)%cases.length);
}, {passive:false});
work.addEventListener('pointerdown', () => suppressClick = false);
work.addEventListener('click', e => {
 if(suppressClick && e.detail){ e.preventDefault(); e.stopPropagation(); suppressClick=false; }
}, true);
const hoverTargets=[caseLink,document.getElementById('choices'),root];
hoverTargets.forEach(node=>{node.addEventListener('pointerenter',()=>{hovering=true});node.addEventListener('pointerleave',()=>{hovering=false});node.addEventListener('focusin',stopRotation);node.addEventListener('touchstart',stopRotation,{passive:true})});
setInterval(()=>{document.getElementById('choices').classList.toggle('is-rotating',!paused&&!hovering&&!introRunning&&!document.hidden);if(!paused&&!hovering&&!introRunning&&!document.hidden&&Date.now()-lastSelection>=10000)select((active+1)%cases.length)},500);
const requested = cases.findIndex(c=>c.id===new URLSearchParams(location.search).get('case'));
select(Math.max(requested,0));
if(requested>=0) stopRotation();
for(const delta of [-1,1]){
 const button=document.createElement('button');
 button.type='button';
 button.className='case-step '+(delta<0?'previous':'following');
 button.setAttribute('aria-label',delta<0?'Previous case':'Next case');
 button.onclick=()=>{stopRotation();select((active+delta+cases.length)%cases.length)};
 root.parentElement.append(button);
}
const guide=document.getElementById('radar-guide');
document.getElementById('read-radar').addEventListener('click',()=>{stopRotation();
 const heading = guide.querySelector('h2');
 heading.tabIndex=-1;
 heading.toggleAttribute('autofocus',matchMedia('(max-width:900px)').matches);
 guide.showModal();
 if(heading.hasAttribute("autofocus")) heading.focus({preventScroll:true});
});
document.getElementById('close-radar-guide').addEventListener('click',()=>guide.close());
guide.addEventListener('click',e=>{if(e.target===guide){const r=guide.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close()}});

const overlay=document.getElementById('arrival'),map=document.getElementById('arrival-map');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const greeting=overlay.querySelector('.arrival-greeting');overlay.prepend(greeting);
const order=[2,1,0,4,3],dots=[],halos=[],names=[],edges=[],spokes=[],rings=[];
const copy = [
  "I start with the decisions my stakeholders own and the constraints they face. I use research to clarify which paths are worth pursuing.",
  "I trace needs across user groups, products, and systems. That helps me spot gaps a single product team might miss.",
  "Complex domains make me curious. I like tinkering until I understand the mechanisms and constraints behind what users experience.",
  "My training in HCI and Data Science helps me adapt my methods to the question. Sometimes that means finding new signals in existing data.",
  "I connect findings from new and past studies with product metrics. That helps me assess whether the product is on track and where research matters most."
];
for(let l=1;l<4;l++){const r=el('polygon',{points:labels.map((_,i)=>pt(i,l*35).join(',')).join(' '),class:'intro-ring',fill:'none',stroke:'#c1cbb8'});map.append(r);rings.push(r)}
order.forEach((i,k)=>{const a=pt(i,140),b=pt(order[(k+1)%5],140);const edge=el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#c1cbb8','stroke-width':1,pathLength:1,class:'intro-edge'});map.append(edge);edges.push(edge)});
labels.forEach((lines,i)=>{const a=pt(i,140),q=labelPositions[i];const spoke=el('line',{x1:a[0],y1:a[1],x2:270,y2:225,stroke:'#a2b28f',pathLength:1,class:'intro-edge'});map.append(spoke);spokes.push(spoke);const dot=el('circle',{cx:a[0],cy:a[1],r:4,class:'intro-dot',fill:'#94ad70'});const halo=el('circle',{cx:a[0],cy:a[1],r:9,class:'intro-halo'});map.append(halo);halos.push(halo);map.append(dot);dots.push(dot);const label=el('text',{x:q[0],y:q[1],'text-anchor':'middle',class:'intro-label'});lines.forEach((s,k)=>label.append(el('tspan',{x:q[0],dy:k?20:0},s)));map.append(label);names.push(label)});
const spark=el('circle',{cx:270,cy:225,r:5,fill:'#b3ca8b',class:'intro-spark'});map.append(spark);
let step=1,tasks=[],animations=[],introPaused=false,clock=0,lastFrame=0,ending=false;
const readingTime = text => 1600 + text.split(/\s+/).length * 300;
const durations = [1350, 4400, ...copy.map(readingTime), 2700];
const later=(fn,ms)=>tasks.push({fn,at:clock+(reduced.matches?0:ms)});
function cancel(){tasks=[];animations.forEach(a=>a.cancel());animations=[]}
function animate(node,frames,options){const a=node.animate(frames,{...options,duration:reduced.matches?0:options.duration,fill:options.fill ?? 'forwards'});animations.push(a);if(introPaused)a.pause();return a}
function draw(node,duration=650){animate(node,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration,easing:'linear'})}
function positionIntro(){
 const r=root.getBoundingClientRect(),f=document.getElementById('featured').getBoundingClientRect();
 overlay.style.setProperty("--chart-height",r.height+"px");
 Object.assign(map.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
 const text=document.querySelector('.intro-copy');Object.assign(greeting.style,{left:f.left+'px',top:(f.top-(innerWidth<=760?44:64))+'px',width:f.width+'px'});
 Object.assign(text.style,{left:f.left+'px',top:f.top+'px',width:f.width+'px'});text.style.setProperty('--intro-text-top',f.top+'px');
 const brand=document.querySelector('.portfolio-brand').getBoundingClientRect();
 Object.assign(document.querySelector('.arrival-brand').style,{left:brand.left+'px',top:brand.top+'px'});
}
function tick(now){const delta=lastFrame?Math.min(now-lastFrame,100):0;lastFrame=now;
 if(introRunning&&!introPaused&&!document.hidden){clock+=delta;const ready=tasks.filter(t=>t.at<=clock);tasks=tasks.filter(t=>t.at>clock);ready.forEach(t=>t.fn())}
 requestAnimationFrame(tick)
}requestAnimationFrame(tick);
function show(n){cancel();step=n;overlay.dataset.step=n;document.getElementById('intro-progress').textContent=String(n).padStart(2,'0')+' / 8';later(()=>n===8?handoff():show(n+1),durations[n-1]);
 dots.forEach((d,i)=>d.classList.toggle('lit',n>=8||order.indexOf(i)<=n-3));halos.forEach((d,i)=>d.classList.toggle('lit',n<8&&order.indexOf(i)<=n-3));names.forEach((t,i)=>t.style.opacity=(n>=8||order.indexOf(i)<=n-3)?1:0);rings.forEach(t=>t.style.opacity=0);spark.style.opacity=0;
 overlay.querySelector(".intro-copy").scrollTop=0;
 const detail=document.getElementById('intro-detail');detail.innerHTML=n>=3&&n<=7?'<p class="trait-copy">'+copy[n-3]+'</p>':'';
 if(n>=3&&n<=7){
  const prose=detail.firstElementChild,i=order[n-3];prose.style.opacity=0;
  // Attention moves from the new axis to the reading position, never both at once.
  animate(dots[i],[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1.8)',offset:.25},{opacity:.55,transform:'scale(1)',offset:.5},{opacity:1,transform:'scale(1.5)',offset:.75},{opacity:1,transform:'scale(1)'}],{duration:850,easing:'ease-in-out'});
  animate(names[i],[{opacity:0},{opacity:1}],{duration:400,easing:'ease-out'});
  later(()=>animate(prose,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:550,easing:'cubic-bezier(.22,1,.36,1)'}),450);
  later(()=>animate(prose,[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],{duration:260,easing:'ease-in'}),durations[n-1]-420);
 }
 if(n===8){spark.style.opacity=1;const target=pt(order[0],140),box=map.getBoundingClientRect(),text=document.querySelector('.arrival-statement').getBoundingClientRect(),scale=Math.min(box.width/540,box.height/460),ox=box.left+(box.width-540*scale)/2,oy=box.top+(box.height-460*scale)/2,source=[(text.left+text.width/2-ox)/scale-270,(text.top+text.height/2-oy)/scale-225];animate(spark,[{transform:'translate('+source[0]+'px,'+source[1]+'px)',opacity:0},{transform:'translate('+source[0]+'px,'+source[1]+'px)',opacity:1,offset:.25},{transform:'translate('+(target[0]-270)+'px,'+(target[1]-225)+'px)',opacity:1}],{duration:450,easing:'ease-in-out',fill:'none'});
 later(()=>{spark.style.opacity=0;names[order[0]].style.opacity=1;edges.forEach((edge,k)=>{later(()=>draw(edge,240),k*240);later(()=>names[order[(k+1)%5]].style.opacity=1,(k+1)*240)});later(()=>spokes.forEach(s=>draw(s,400)),1200);rings.forEach((r,k)=>later(()=>{r.style.opacity=1;animate(r,[{transform:'scale(.1)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:400,easing:'ease-out'})},1600+k*100))},450);
 }
}

function finish(){overlay.hidden=true;cancel();introRunning=false;ending=false;document.body.classList.remove('arriving','intro-handoff');document.querySelector('.portfolio-header').animate([{opacity:0,transform:'translateY(-20px)'},{opacity:1,transform:'translateY(0)'}],{duration:reduced.matches?0:600,easing:'ease-out'});document.querySelectorAll('main,body>footer,.portfolio-header').forEach(e=>e.inert=false);try{sessionStorage.setItem('guanjie-arrival','seen')}catch{};lastSelection=Date.now();if(overlay.contains(document.activeElement))document.getElementById('replay').focus({preventScroll:true})}
function handoff(){if(ending)return;ending=true;const mapTop=map.getBoundingClientRect().top;window.scrollTo({top:scrollY+root.getBoundingClientRect().top-mapTop,behavior:'instant'});select(0);document.body.classList.add('intro-handoff','profiles-arrive');dots.forEach(d=>d.classList.remove('lit'));spark.getAnimations().forEach(a=>a.cancel());spark.style.opacity=0;animate(overlay,[{opacity:1},{opacity:0}],{duration:600,easing:'ease-in-out'});later(()=>{finish();setTimeout(()=>document.body.classList.remove('profiles-arrive'),1800)},600)}
function start(){cancel();ending=false;introPaused=false;overlay.dataset.paused='false';introRunning=true;paused=reduced.matches;overlay.dataset.step='1';overlay.classList.add('intro-reset');overlay.hidden=false;void overlay.offsetWidth;overlay.classList.remove('intro-reset');document.body.classList.add('arriving');if(innerWidth<=760){window.scrollTo({top:root.getBoundingClientRect().top+scrollY-85,behavior:'instant'})}else document.getElementById('work').scrollIntoView({behavior:'instant',block:'start'});positionIntro();document.querySelectorAll('main,body>footer,.portfolio-header').forEach(e=>e.inert=true);playbackButton(document.getElementById('intro-pause'),false,'introduction');show(1)}
function pauseIntro(){introPaused=!introPaused;overlay.dataset.paused=String(introPaused);animations.forEach(a=>introPaused?a.pause():a.play());playbackButton(document.getElementById('intro-pause'),introPaused,'introduction')}
playbackButton(document.getElementById('intro-pause'),false,'introduction');document.getElementById('intro-pause').onclick=pauseIntro;document.getElementById('skip-intro').onclick=()=>{select(0);finish()};document.getElementById('replay').onclick=start;
document.addEventListener('keydown',e=>{if(introRunning&&e.key==='Escape'){e.preventDefault();select(0);finish()}});
document.addEventListener('visibilitychange',()=>{if(!introRunning)return;animations.forEach(a=>document.hidden||introPaused?a.pause():a.play())});
window.addEventListener('resize',()=>{if(introRunning){if(innerWidth<=760)window.scrollTo({top:scrollY+root.getBoundingClientRect().top-85,behavior:'instant'});positionIntro()}});
let seen=false;try{seen=sessionStorage.getItem('guanjie-arrival')==='seen'}catch{};if(!seen&&!location.hash&&!reduced.matches){document.fonts.ready.then(start)};
})();
