(() => {
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const data={"questions": ["Which segments showed higher AI engagement in our sample?", "Did people who used our AI product differ from those who used only competing AI products?", "Which tools did people use alongside ours, and how common were those combinations?", "Was greater use of one tool associated with greater or lesser use of another?", "Which barriers were associated with usage, beyond how commonly each barrier was reported?"], "decisions": ["Compare overall AI engagement by segment with the profile of our product’s users. The combination helped identify which audiences were worth pursuing or investigating further.", "Read common tool combinations alongside relationships in usage intensity. Together they helped frame where to investigate coexistence or direct competition and what position might make sense for our product.", "Use the barrier analysis to identify improvements worth considering. Then assess which improvements suit the audience we could serve and the role our product could play alongside other tools."]};
document.querySelectorAll('.pulse-diagram').forEach(figure => {
const svg=figure.querySelector('svg'), ns=svg.namespaceURI;
const make=(tag,attrs,parent)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e};
const inputs=['Industry segment','AI usage frequency and depth','Reported barriers','Usage of our product','Usage of competitor products'];
const decisions=['Market and audience','Product positioning','Product priorities'];
const sources=[[0,1],[0,3,4],[3,4],[3,4],[1,2]];
const stage=Number(figure.dataset.stage);
const groups = [[0,1],[2,3],[4]];
const compact = document.createElement('div');
compact.className = 'pulse-stack';
figure.append(compact);
function block(parent, label, body, kind='') {
  const item = document.createElement('div');
  item.className = kind;
  if (label) {
    const heading = document.createElement('small');
    heading.textContent = label;
    item.append(heading);
  }
  item.append(body);
  parent.append(item);
  return item;
}
function arrow(row) {
  block(row,'','','pulse-arrow').setAttribute('aria-hidden','true');
}
if (stage===1) data.questions.forEach((question,i)=>{
  const row = block(compact,'','');
  block(row,'',sources[i].map(n=>inputs[n]).join(' + '),'pulse-factors');
  arrow(row);
  block(row,'Question '+(i+1),question,'pulse-answer');
});
if (stage===2) groups.forEach((questions,i)=>{
  const row = block(compact,'','');
  const bundle=block(row,'','','pulse-bundle');
  questions.forEach(n=>block(bundle,'Question '+(n+1),data.questions[n]));
  arrow(row);
  block(row,decisions[i],data.decisions[i],'pulse-result');
  if(i===2) block(row,'','Audience and positioning guide which improvements to prioritize.','pulse-constraint');
});
const first=stage===1 ? 0 : 7, last=stage===1 ? 6 : 11;
let step=last, timer, animations=[], positions={};
const narrow=()=>figure.getBoundingClientRect().width<710;
function element(id,label,body,kind){
 const group=make('g',{class:'node',opacity:0},svg.querySelector('.nodes'));
 const foreign=make('foreignObject',{},group), box=document.createElement('div');box.className='box '+kind;
 if(label){const tag=document.createElement('small');tag.textContent=label;box.append(tag)}
 box.append(document.createTextNode(body));foreign.append(box);return {id,group,foreign,box};
}
const nodes=[...inputs.map((v,i)=>element('i'+i,'',v,'')),...data.questions.map((v,i)=>element('q'+i,'Question '+(i+1),v,'question')),...data.decisions.map((v,i)=>element('d'+i,decisions[i],v,'decision'))];
function layout(stage){
 const p={};
 const put=(id,x,y,w,h)=>p[id]={x,y,w,h};
 // Identical question widths and row positions keep the text stable during the pan.
 inputs.forEach((_,i)=>{
   if(i<3) put('i'+i,0,70+i*270,200,156);
   else put('i'+i,286,204+(i-3)*270,204,158);
 });
 data.questions.forEach((_,i)=>put('q'+i,stage===2?0:610,4+i*182,498,176));
 data.decisions.forEach((_,i)=>put('d'+i,605,4+i*302,464,296));
 svg.setAttribute('viewBox','0 0 1140 916');
 svg.style.setProperty('--scale',1140/figure.clientWidth);
 return p;
}
function link(a,b,{temporary=false,delay=0,dashed=false,animate=true,lane=0}={}){
 const A=positions[a],B=positions[b];let x,y,u,v,d,angle=0;
 if(dashed){
   // Two sources meet a single rail. Only its destination carries a tip.
   x=A.x+A.w;y=A.y+A.h/2;u=B.x+B.w;v=B.y+B.h/2;
   const rail=x+50;
   d=lane ? `M${x} ${y} Q${rail} ${y} ${rail} ${y+50}`
     : `M${x} ${y} Q${rail} ${y} ${rail} ${y+50} V${v-50} Q${rail} ${v} ${u} ${v}`;
   angle=180;
 }else if(a==='i1' && b==='q4'){
   x=A.x+A.w;y=A.y+A.h/2;u=B.x;v=B.y+B.h/2+lane*20;
   // Carry the line through the open gap between tool labels before turning down.
   d=`M${x} ${y} C280 ${y} 397 ${y} 460 ${y} C522 ${y} 511 ${v} ${u} ${v}`;
 }else{
   x=A.x+A.w;y=A.y+A.h/2;u=B.x;v=B.y+B.h/2+lane*20;
   const k=(u-x)*.5;d='M'+x+' '+y+' C'+(x+k)+' '+y+' '+(u-k)+' '+v+' '+u+' '+v;
 }
 const group=make('g',{},svg.querySelector('.edges')),color='var(--site-accent)';
 const path=make('path',{d,fill:'none',stroke:color,'stroke-width':2},group);
 const tip=make('path',{d:'M -10 -5 L 0 0 L -10 5',transform:'translate('+u+' '+v+') rotate('+angle+')',fill:'none',stroke:color,'stroke-width':2},group);
 if(dashed && lane) tip.style.display='none';
 if(dashed)path.setAttribute('stroke-dasharray','9 6');
 if(animate&&!reduced.matches){
   const dur=650, len=path.getTotalLength();
   let reveal=path;
   if(dashed){
     const id='reveal-'+a+'-'+b;
     const mask=make('mask',{id,maskUnits:'userSpaceOnUse',x:0,y:0,width:1140,height:960},group);
     reveal=make('path',{d,fill:'none',stroke:'white','stroke-width':6},mask);
     path.setAttribute('mask','url(#'+id+')');
   }
   animations.push(reveal.animate([{strokeDasharray:len,strokeDashoffset:len},{strokeDasharray:len,strokeDashoffset:0}],{duration:dur,delay,fill:'both'}));
   animations.push(tip.animate([{opacity:0},{opacity:1}],{duration:100,delay:delay+dur-60,fill:'both'}));
 }
 if(temporary && !reduced.matches)animations.push(group.animate([{opacity:1},{opacity:0}],{duration:reduced.matches?1:360,delay:reduced.matches?700:delay+1760,fill:'forwards'}));
}
let pan=false;
function render(){
 if(!figure.clientWidth || narrow()) return;
 const sliding = pan && step===7;

 animations.forEach(a=>a.cancel());animations=[];svg.querySelector('.edges').replaceChildren();
 const qi=step===1?0:step>=3&&step<=6?step-2:-1;
 positions=layout(stage);
 nodes.forEach(({id,group,foreign,box})=>{
   const {x,y,w,h}=positions[id],n=Number(id.slice(1)),type=id[0];
   const visible=type==='i'?(sliding || stage<2)&&(n<3||step>=2):type==='q'?stage===2||stage===1&&n<=(step===2?0:qi):stage===2&&step>=8+n;
   group.style.transform='translate('+x+'px,'+y+'px)';foreign.setAttribute('width',w);foreign.setAttribute('height',h);
   group.style.opacity=visible?1:0;group.setAttribute('aria-hidden',String(!visible || sliding && type==='i'));
   const fresh=step===0 || type==='q'&&qi===n||type==='d'&&step===8+n;
   if(visible&&fresh&&!reduced.matches)animations.push(group.animate([{opacity:0},{opacity:1}],{duration:420,delay:step===0?n*100:500,fill:'backwards'}));
 });
 if(sliding){
   [3,4].forEach(n=>link('i1','i'+n,{animate:false}));
   // Move inputs and their two links off-canvas with the five questions.
   const tracks=nodes.filter(item=>item.id[0]!=='d').map(item=>({
     element:item.group, x:positions[item.id].x+(item.id[0]==='q'?610:0),
     y:positions[item.id].y
   }));
   tracks.push({element:svg.querySelector('.edges'),x:0,y:0});
   for(const {element,x,y} of tracks){
     const transform=offset=>'translate('+(x-offset)+'px,'+y+'px)';
     animations.push(element.animate([{transform:transform(0)},{transform:transform(610)}],
       {duration:950,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'}));
   }
   pan=false;
 }
 if(stage===1){if(step>=2)[3,4].forEach(n=>link('i1','i'+n,{animate:step===2}));
   if(qi>=0 && !reduced.matches)sources[qi].forEach((n,j)=>link('i'+n,'q'+qi,{temporary:true,lane:j-1}));}
 if(stage===2){
   groups.forEach((qs,k)=>{if(step>=8+k)qs.forEach((q,j)=>link('q'+q,'d'+k,{animate:step===8+k,lane:qs.length===1?0:j-.5}));});
   if(step===11)[0,1].forEach(n=>link('d'+n,'d2',{dashed:true,lane:n}));
 }
}

 let active=false;
 function advance() {
   render();
   if(active && step<last) timer=setTimeout(()=>{step++;advance()},step===0?2100:step===2||step===7?1400:3000);
 }
 // Sequence visible groups across observer callbacks. Scrolling past a group
 // releases its slot immediately, so off-screen rows never hold up the reader.
 const waiting = new Set();
 let playingRow, rowTimer;
 function finishRow() {
   clearTimeout(rowTimer);
   if (playingRow) {
     playingRow.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
     reveal.unobserve(playingRow);
     playingRow=null;
   }
 }
 function playNextRow() {
   if (playingRow || !narrow()) return;
   for (const row of waiting) {
     waiting.delete(row);
     row.classList.remove('pending');
     if (reduced.matches) {
       reveal.unobserve(row);
       continue;
     }
     playingRow=row;
     // Two full questions need a longer pause than a list of survey factors.
     const arrowStart=stage===1 ? 1250 : 1900;
     const answerStart=arrowStart+550;
     for (const item of row.children) {
       const arrow=item.classList.contains('pulse-arrow');
       const answer=item.matches('.pulse-answer,.pulse-result,.pulse-constraint');
       const frames=arrow
         ? [{transform:'scaleY(0)'},{transform:'scaleY(1)'}]
         : [{opacity:innerWidth<=900 ? .8 : 0},{opacity:1}];
       item.animate(frames,{
         delay:arrow ? arrowStart : answer ? answerStart : 0,
         duration:420, easing:'ease-out', fill:'backwards'
       });
     }
     rowTimer=setTimeout(()=>{
       finishRow();
       playNextRow();
     },answerStart+420+800);
     break;
   }
 }
 const reveal = new IntersectionObserver(entries=>{
   for (const {target,isIntersecting} of entries) {
     if (isIntersecting && target.classList.contains('pending')) waiting.add(target);
     if (!isIntersecting) {
       waiting.delete(target);
       if (target===playingRow) finishRow();
     }
   }
   playNextRow();
 },{rootMargin:"0px 0px -44px 0px"});
 for(const row of compact.children){
   row.classList.add('pending');
   reveal.observe(row);
 }
 let lastY=scrollY, lastTime=performance.now();
 function catchUp(){
   const now=performance.now(), dy=scrollY-lastY;
   const rushing=dy<0 || dy>Math.max(16,Math.min(90,now-lastTime)*0.85);
   lastY=scrollY; lastTime=now;
   if(innerWidth>900 || !narrow() || !compact.offsetHeight) return;
   const limit=rushing ? innerHeight : innerHeight*.42;
   for(const row of compact.children){
     const top=row.getBoundingClientRect().top;
     if(top>=limit)break;
     if(row===playingRow && !rushing && top>125)continue;
     waiting.delete(row);
     row.classList.remove('pending');
     reveal.unobserve(row);
     if(row===playingRow)finishRow();
   }
   playNextRow();
 }
 addEventListener('scroll',catchUp,{passive:true});
 addEventListener('pageshow',catchUp);
 addEventListener('resize',catchUp);
 let previous, lastWidth;
 function activate(enabled) {
   if(reduced.matches) { finishRow(); playNextRow(); }
   lastWidth=figure.clientWidth;
   clearTimeout(timer);
   active=enabled;
   step=active && !reduced.matches ? first : last;
   advance();
 }
 document.addEventListener('chapterenter',event=>{
   pan=stage===2 && previous==='questions' && !narrow() && !reduced.matches;
   previous=event.target.id;
   activate(event.target.contains(figure));
 });
 reduced.addEventListener('change',()=>activate(active));
 new ResizeObserver(()=>{
   if(figure.clientWidth && lastWidth!==figure.clientWidth){lastWidth=figure.clientWidth;render()}
 }).observe(figure);
});
})();
