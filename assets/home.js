// Enhance ordinary upstream links with local project notes and filtering.
const groups = [...document.querySelectorAll('#parts section')];
const tools = document.querySelector('.tools');
const search = tools.querySelector('input');
const department = tools.querySelector('select');
const empty = document.querySelector('#empty');
const dialog = document.querySelector('#credits dialog');
const examples = {
  'app-list': ['Vue', 'Quasar', 'Font Awesome'],
  'calcgrid-together': ['IronCalc', 'Yrs', 'Yjs'],
  'dev-aide': ['CodeMirror', 'TypeScript', 'Oxc', 'xterm.js'],
  'smithy-repository': ['Gitoxide', 'Similar'],
  'comms-inbox': ['IMAP', 'Lettre', 'mail-parser', 'mail-auth'],
  'chat-single-room': ['str0m', 'Opus-rs', 'SFrame', 'Tokio XMPP'],
  'marble-dashboard': ['PostgreSQL', 'rust_decimal', 'Jiff'],
};
tools.hidden = false;
for (const group of groups) {
  const name = group.querySelector('h3').textContent;
  department.add(new Option(name, name));
  for (const project of group.querySelectorAll('a')) {
    if (!project.querySelector('img')) {
      project.dataset.initial = project.textContent.trim().charAt(0).toUpperCase();
    }
    project.onclick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector('small').textContent = name;
      dialog.querySelector('h2').textContent = project.textContent;
      dialog.querySelector('p').textContent = project.dataset.note;
      const notice = dialog.querySelector('.notice');
      notice.textContent = project.dataset.license
        ? 'Package terms · ' + project.dataset.license
        : 'See the project for license terms.';
      dialog.querySelector('a').href = project.href;
      const example = dialog.querySelector('.example');
      const image = Object.keys(examples).find((key) => examples[key].includes(project.textContent));
      example.hidden = !image;
      if (image) {
        example.href = '/assets/screens/' + image + '.png';
        example.textContent = 'View related screen →';
      }
      dialog.showModal();
    };
  }
}
function filter() {
  const term = search.value.trim().toLowerCase();
  let total = 0;
  for (const group of groups) {
    const name = group.querySelector('h3').textContent;
    const active = !department.value || department.value === name;
    let matches = 0;
    for (const item of group.querySelectorAll('a')) {
      const text = [item.textContent, item.dataset.note, name].join(' ').toLowerCase();
      item.hidden = !active || !text.includes(term);
      if (!item.hidden) matches++;
    }
    group.hidden = !matches;
    total += matches;
  }
  empty.hidden = total > 0;
  tools.querySelector('output').value = total + (total === 1 ? ' project' : ' projects');
}
search.oninput = department.onchange = filter;
empty.querySelector('button').onclick = () => {
  search.value = department.value = '';
  filter();
  search.focus();
};
window.addEventListener('pageshow', filter);

const guides = document.querySelectorAll('.guides a');
const views = document.querySelectorAll('.switches a');
const showAll = document.querySelector('.switches .show-all');
const screenLink = document.querySelector('.tour figure a');
function filterTour(name) {
  for (const guide of guides) {
    if (guide.dataset.guide === name) guide.setAttribute('aria-current', 'true');
    else guide.removeAttribute('aria-current');
  }
  for (const view of views) view.hidden = !!name && view.dataset.guide !== name;
  showAll.setAttribute('aria-pressed', String(!name));
}
function selectScreen(view) {
  for (const guide of guides) {
    guide.classList.toggle('speaking', guide.dataset.guide === view.dataset.guide);
  }
  for (const link of views) link.removeAttribute('aria-current');
  view.setAttribute('aria-current', 'true');
  screenLink.href = screenLink.firstElementChild.src = view.href;
  screenLink.firstElementChild.alt = view.textContent;
  document.querySelector('.tour figcaption').textContent = view.dataset.caption;
}
for (const link of [...guides, ...views]) {
  link.onclick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hash) filterTour(link.dataset.guide);
    selectScreen(link.hash ? document.getElementById(link.hash.slice(1)) : link);
  };
}
showAll.hidden = false;
showAll.onclick = () => filterTour();
const initialView = document.querySelector('.switches a:target') || views[0];
filterTour(initialView.dataset.guide);
selectScreen(initialView);

const steps = [...document.querySelectorAll('.steps li')];
const perspective = document.querySelector('.routing select');
const controls = document.querySelector('#order .actions');
const [prev, next] = controls.querySelectorAll('button');
controls.hidden = document.querySelector('.routing').hidden = false;
const copy = steps.map((step) => [step.textContent, step.dataset.app, step.dataset.tech]);
let current = 0;
function showStep() {
  steps.forEach((step, index) => {
    step.hidden = current !== index;
    step.textContent = copy[index][perspective.selectedIndex];
  });
  controls.querySelector('output').value = 'Step ' + (current + 1) + ' / ' + steps.length;
  prev.disabled = current === 0;
  next.disabled = current === steps.length - 1;
}
prev.onclick = () => {
  current--;
  showStep();
};
next.onclick = () => {
  current++;
  showStep();
};
perspective.onchange = showStep;
showStep();
