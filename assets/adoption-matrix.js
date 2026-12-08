// The lens paths and cell coordinates follow the original adoption storyboard.
const adoptionViews = {
  collaboration: [
    {label:'Where does the value land?', cells:['v1','v3']},
    {label:'How does interest reach a decision?', cells:['v1','c1','c2','c3','a3']},
    {label:'What must be true to adopt?', cells:['v1','v2','c3']}
  ],
  research: [
    {label:'Existing signals', cells:['v2','v3'], pins:{v2:'Admin hesitation',v3:'CTO interest'}},
    {label:'Cross-role survey', cells:['v1','v2'], pins:{v1:'Operational need'}},
    {label:'Decision histories', cells:['c1','c2','c3','a2','a3'], pins:{c2:'Fit, effort, and risk'}}
  ],
  impact: [
    {label:'Design handoff', cells:['v1','c1','c2'], pins:{c1:'Invitation',c2:'Shared context'}},
    {label:'Sandbox proposal', cells:['v2','c2','a2'], pins:{c2:'Evaluate fit'}},
    {label:'Product discovery', cells:['v1','c1','c2','v3','c3','a3'], pins:{v1:'Frontline discovery'}}
  ]
};

const originalMatrix = document.querySelector('#collaboration .role-matrix');
const template = originalMatrix.cloneNode(true);
for (const story of document.querySelectorAll('[data-matrix]')) {
  const key = story.dataset.matrix;
  const views = adoptionViews[key];
  const chapter = story.closest('.chapter');
  const matrix = story.firstElementChild || story.appendChild(template.cloneNode(true));
  const controls = document.createElement('div');
  controls.className = 'perspectives';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label', chapter.querySelector('.eyebrow').textContent);
  const hint = document.createElement('span');
  hint.className = 'lens-label';
  hint.textContent = 'Select a perspective to highlight related cells';
  story.prepend(hint, controls);
  const roles = Array.from(matrix.querySelectorAll('thead th')).slice(1);
  matrix.querySelectorAll('tbody tr').forEach(row => {
    row.querySelectorAll('td').forEach((cell, i) => {
      const label = document.createElement('span');
      label.className = 'compact-role';
      label.setAttribute('aria-hidden','true');
      label.textContent = roles[i].textContent;
      cell.prepend(label);
    });
  });

  // The reviewed paragraphs double as captions, so a reader only reads them once.
  const caption = document.createElement('div');
  caption.className = 'matrix-caption';
  caption.setAttribute('aria-live','polite');
  story.append(caption);
  let passages;
  if (key === 'collaboration') {
    const explanations = [
      'Frontline operators saw relief from recurring problems. CTOs saw business value.',
      'When a frontline operator brings a solution to the cloud admin, the admin assesses its fit, feasibility, and risk. That assessment informs the business case for adoption.',
      'Customer CTO support alone did not resolve the cloud admin’s concerns about migration.'
    ];
    passages = explanations.map(text => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    });
  } else {
    passages = key === 'impact'
      ? Array.from(chapter.querySelectorAll(':scope > p[data-matrix-caption]'))
      : Array.from(chapter.querySelectorAll(':scope > p')).filter(p => p.firstElementChild?.tagName === 'STRONG').slice(0, views.length);
  }
  caption.append(...passages);
  const small = matchMedia('(max-width:675px)');
  const panel = document.createElement('div');
  panel.id = 'perspective-'+key;
  let selected=0;
  function arrange() {
    const buttons=controls.querySelectorAll(':scope > button');
    buttons.forEach((button,i)=>{
      if(small.matches){
        button.setAttribute('aria-expanded',String(i===selected));
        button.setAttribute('aria-controls',panel.id);
      } else {
        button.removeAttribute('aria-expanded');
        button.removeAttribute('aria-controls');
      }
    });
    if(small.matches){
      panel.append(caption,matrix);
      if(selected>=0) buttons[selected].after(panel);
      else controls.append(panel);
      panel.hidden=selected<0;
    }else{
      story.append(matrix,caption);
      panel.remove();
    }
  }
  small.addEventListener('change',()=>show(Math.max(0,selected)));
  function show(index) {
    selected=index;
    arrange();
    const view = views[index];
    Array.from(controls.querySelectorAll(":scope > button")).forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
    if(index<0) return;
    passages.forEach((p,i) => { p.hidden = i !== index; });
    for (const cell of matrix.querySelectorAll('[data-cell]')) {
      const id = cell.dataset.cell;
      const active = view.cells.includes(id);
      cell.classList.toggle('active',active);
      cell.classList.toggle('unknown',key === 'research' && index < 2 && !active);
      cell.querySelector('.pin')?.remove();
      if (view.pins?.[id]) {
        const pin = document.createElement('span');
        pin.className = 'pin';
        pin.textContent = view.pins[id];
        cell.append(pin);
      }
      if (active && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cell.getAnimations().forEach(animation => animation.cancel());
        cell.animate([{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}], {duration:650,easing:'ease-out'});
      }
    }
  }
  views.forEach((view,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = view.label;
    button.addEventListener('click', () => {
      show(small.matches && index===selected ? -1 : index);
      if(small.matches) button.scrollIntoView({block:'start',behavior:'instant'});
    });
    controls.append(button);
  });
  show(0);
}
