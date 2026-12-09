(() => {
const current = portfolioCases.find(item => item.id === document.body.dataset.case);
const axes = current.evidence.map(item => item.axis);
const ns='http://www.w3.org/2000/svg';function el(t,a,text){const e=document.createElementNS(ns,t);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,v));if(text)e.textContent=text;return e}function radar(){const svg=el('svg',{viewBox:'0 0 420 340',class:'profile-radar',role:'img','aria-label':current.title.replace(/[.!?]$|$/, mark => mark || '.')+' Subjective case emphasis, increasing from inner ring 1 to outer ring 4. '+axes.map((a,i)=>a+' '+current.scores[i]+' of 4').join('. ')});const pt=(i,r)=>[210+Math.cos(-Math.PI/2+i*2*Math.PI/5)*r,164+Math.sin(-Math.PI/2+i*2*Math.PI/5)*r];for(let l=1;l<=4;l++)svg.append(el('polygon',{points:axes.map((_,i)=>pt(i,l*25).join(',')).join(' '),fill:'none',stroke:'#bdc8b8'}));const labels=[['Technical','domain depth'],['Systems &','ecosystem breadth'],['Cross-functional','impact'],['UXR roadmapping','& triangulation'],['Methodological','rigor']];labels.forEach((lines,i)=>{const p=[[210,27],[347,90],[302,278],[118,278],[66,90]][i];const t=el('text',{x:p[0],y:p[1],'text-anchor':'middle',class:'dimension-label'});lines.forEach((line,j)=>t.append(el('tspan',{x:p[0],dy:j?19:0},line)));svg.append(t)});svg.append(el('polygon',{points:current.scores.map((v,i)=>pt(i,v*25).join(',')).join(' '),fill:current.color,'fill-opacity':.18,stroke:current.color,'stroke-width':2}));current.scores.forEach((v,i)=>{const p=pt(i,v*25);svg.append(el('circle',{cx:p[0],cy:p[1],r:4,fill:current.color}));svg.append(el('text',{x:p[0]+8,y:p[1]-6},String(v)))});return svg}
const guide = "My assessment of what this case demonstrates across five dimensions. Scores run from 1 for limited emphasis to 4 for a central theme supported by concrete evidence. These are subjective case profiles, not measurements of ability.";
const chapters = Array.from(document.querySelectorAll('.chapter'));
const menu = document.querySelector('.chapter-menu');
const contents = Array.from(menu.querySelectorAll('a'));
const compact = matchMedia('(max-width: 900px)');
const next = document.querySelector('.reader-actions .next');
const back = document.querySelector('.reader-actions .back');
const destination = new URL(next.href);
destination.searchParams.set('case',portfolioCases[(portfolioCases.indexOf(current)+1)%portfolioCases.length].id);
const home = destination.href;
const dialog = document.createElement('dialog');
dialog.className = 'profile-dialog';
dialog.setAttribute('aria-labelledby', 'profile-heading');
dialog.innerHTML = `<div class="radar-dialog-heading"><button class="profile-close dialog-close" type="button" aria-label="Close case profile">×</button><h2 id="profile-heading">What this case demonstrates</h2></div><div class="radar-dialog-body"><p></p>
  <div class="profile-columns"><div class="radar-mount"></div><ol class="profile-evidence" id="profile-details"></ol></div></div>`;
dialog.querySelector('p').textContent = current.radarGuide || guide;
dialog.querySelector('.radar-mount').prepend(radar());
dialog.querySelector('.profile-close').onclick = () => dialog.close();
for (const item of current.evidence) {
  const row = document.createElement('li');
  const label = document.createElement('b');
  label.textContent = item.axis + ' · ' + item.score + '/4';
  const note = document.createElement('p');
  note.textContent = item.copy;
  row.append(label, note);
  const link = document.createElement('a');
  link.href = '#' + item.sections[0];
  link.textContent = 'See the evidence';
  link.setAttribute('aria-label', 'See the evidence for ' + item.axis);
  link.onclick = () => dialog.close();
  row.append(link);
  dialog.querySelector('ol').append(row);
}
document.body.append(dialog);
const profile = document.createElement('button');
profile.type = 'button';
profile.className = 'profile-open';
const thumbnail = radar();
thumbnail.setAttribute('aria-hidden', 'true');
thumbnail.setAttribute('viewBox', '100 50 220 220');
thumbnail.querySelectorAll('text').forEach(label => label.remove());
const profileLabel = document.createElement('span');
profileLabel.textContent = 'View radar';
profile.append(thumbnail, profileLabel);
profile.setAttribute('aria-haspopup', 'dialog');
profile.onclick = () => {
 const heading = dialog.querySelector('h2');
 heading.tabIndex=-1;
 heading.toggleAttribute('autofocus',matchMedia('(max-width:900px)').matches);
 dialog.showModal();
 if(heading.hasAttribute("autofocus")) heading.focus({preventScroll:true});
};
document.querySelector('.profile-control').append(profile);

const currentChapter = menu.querySelector('.current-chapter');
let readingIndex = -1;
function markChapter(index) {
  if (readingIndex !== index) {
    readingIndex = index;
    chapters[index].dispatchEvent(new CustomEvent('chapterenter', {bubbles:true}));
  }
  contents.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  currentChapter.textContent = contents[index].textContent;
}
function showChapter(moveFocus) {
  const index = Math.max(0, chapters.findIndex(section => '#' + section.id === location.hash));
  chapters.forEach((section, i) => {
    section.hidden = !compact.matches && i !== index;

  });
  markChapter(index);
  menu.open = !compact.matches;
  back.hidden = compact.matches || index === 0;
  if (index > 0) back.href = contents[index - 1].href;
  const atEnd = compact.matches || index === chapters.length - 1;
  next.href = atEnd ? home : contents[index + 1].href;
  next.textContent = atEnd ? 'All cases' : 'Next · ' + contents[index + 1].textContent;
  if (moveFocus) {
    chapters[index].querySelector('h1,h2').focus({preventScroll:true});
    chapters[index].scrollIntoView({block:'start'});
  }
}
const header = document.querySelector('.portfolio-header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
}).observe(header);
const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('role','progressbar');
progress.setAttribute('aria-label','Case reading progress');
progress.setAttribute('aria-valuemin','0');
progress.setAttribute('aria-valuemax','100');
const fill = document.createElement('span');
progress.append(fill);
document.body.prepend(progress);
let scheduled = false;
function trackReading() {
  if (!compact.matches || scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    const threshold = header.offsetHeight + menu.querySelector('summary').offsetHeight + 24;
    const start = chapters[0].getBoundingClientRect().top;
    const end = chapters[chapters.length - 1].getBoundingClientRect().bottom;
    const offset = header.offsetHeight + menu.querySelector('summary').offsetHeight;
    const travel = end - start - (innerHeight - offset);
    const fraction = travel > 0 ? Math.min(1,Math.max(0,(offset - start) / travel)) : 1;
    fill.style.transform = 'scaleX(' + fraction + ')';
    progress.setAttribute('aria-valuenow', String(Math.round(100 * fraction)));
    let index = 0;
    chapters.forEach((chapter,i) => {
      if (chapter.getBoundingClientRect().top <= threshold) index = i;
    });
    markChapter(index);
  });
}
new ResizeObserver(trackReading).observe(document.querySelector('.case-body'));
window.addEventListener('resize', trackReading);
window.addEventListener('pageshow', trackReading);
window.addEventListener('scroll', trackReading, {passive:true});
menu.addEventListener('click', event => {
  if (compact.matches && event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && menu.open && !dialog.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
window.addEventListener('hashchange', event => {
  const from = new URL(event.oldURL).hash;
  const to = new URL(event.newURL).hash;
  const connectsRoles = (from === '#roles' && to === '#collaboration') ||
    (from === '#collaboration' && to === '#roles');
  if (connectsRoles && current.id === 'adoption' && !compact.matches && document.startViewTransition &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(() => showChapter(true));
  } else showChapter(true);
});
compact.addEventListener('change', () => showChapter(Boolean(location.hash)));
showChapter(Boolean(location.hash));
})();

// Draw in CSS pixels so the arrowheads keep their proportions as cards wrap.
document.querySelectorAll('.branching,.convergence').forEach(figure => {
  const branching = figure.classList.contains('branching');
  const root = figure.querySelector('.prompt-root,.logic-result');
  const cards = [...figure.querySelectorAll('.branches > div,li')];
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.classList.add('logic-arrows');
  svg.setAttribute('aria-hidden','true');
  figure.append(svg);
  function path(d) {
    const line = document.createElementNS(ns,'path');
    line.setAttribute('d',d);
    svg.append(line);
  }
  function tip(x,y) {
    path(`M${x-6} ${y-3.5} L${x} ${y} l-6 3.5`);
  }
  new ResizeObserver(() => {
    svg.replaceChildren();
    const area = figure.getBoundingClientRect();
    if (!area.width) return;
    function bounds(card) {
      const b = card.getBoundingClientRect();
      return {left:b.left-area.left,right:b.right-area.left,mid:(b.top+b.bottom)/2-area.top,bottom:b.bottom-area.top};
    }
    const hub = bounds(root);
    const items = cards.map(bounds);
    if (branching && items[0].left < hub.right) {
      for (const item of items) {
        path(`M10 ${hub.bottom} V${item.mid-14} Q10 ${item.mid} ${item.left-3} ${item.mid}`);
        tip(item.left-3,item.mid);
      }
      return;
    }
    for (const item of items) {
      const start = branching ? hub : item;
      const end = branching ? item : hub;
      const x = end.left-(branching ? 4 : 13);
      const bend = (x-start.right)*.55;
      path(`M${start.right} ${start.mid} C${start.right+bend} ${start.mid} ${x-bend} ${end.mid} ${x} ${end.mid}`);
      if (branching) tip(x,end.mid);
    }
    if (!branching) {
      path(`M${hub.left-13} ${hub.mid} h10`);
      tip(hub.left-3,hub.mid);
    }
  }).observe(figure);
});
