// Enhance ordinary upstream links with local project notes and filtering.
const groups = [...document.querySelectorAll('#parts section')];
const tools = document.querySelector('.tools');
const search = tools.querySelector('input');
const department = tools.querySelector('select');
const empty = document.querySelector('#empty');
const dialog = document.querySelector('#credits dialog');
const examples = {
  'app-list': ['Vue', 'Quasar', 'Font Awesome'],
  'calcgrid-together': ['IronCalc', 'Tabulator'],
  'dev-aide': ['CodeMirror', 'TypeScript', 'Oxc', 'xterm.js'],
  'smithy-repository': ['Gitoxide'],
  'smithy-review': ['Similar'],
  'comms-inbox': ['IMAP', 'Lettre', 'mail-parser', 'mail-auth'],
  'chat-single-room': ['str0m', 'Opus-rs', 'SFrame', 'xmpp-rs'],
  'three-racks': ['Three.js'],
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
      const { license, driver, fork, termsUrl } = project.dataset;
      dialog.querySelector('.notice').textContent = t('Project terms · {terms}', { terms: license });
      const links = dialog.querySelector('.project-links');
      links.replaceChildren();
      for (const [url, label] of [[project.href, t('Visit project ↗')], [driver, t('Rust driver ↗')],
        [fork, driver ? t('Moqui driver fork ↗') : t('Moqui fork ↗')], [termsUrl, t('License details ↗')]]) {
        if (!url) continue;
        const link = document.createElement('a');
        link.href = url;
        link.textContent = label;
        links.append(link);
      }
      const example = dialog.querySelector('.example');
      const image = Object.keys(examples).find((key) => examples[key].includes(project.textContent));
      const wiki = ['Yjs', 'Yrs', 'Tiptap', 'ProseMirror'].includes(project.textContent);
      example.hidden = !image && !wiki;
      if (wiki) {
        example.href = 'https://github.com/moqui/mr-moqui/blob/master/docs/ui/Qvt-Client.md#collaborative-editing';
        example.textContent = t('How shared editing works ↗');
      } else if (image) {
        example.href = '/assets/screens/' + image + '.png';
        example.textContent = t('View related screen →');
      }
      dialog.showModal();
    };
  }
}
// Find “edicion” in “edición”, too.
const plain = (text) => text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
function filter() {
  const term = plain(search.value);
  let total = 0;
  for (const group of groups) {
    const name = group.querySelector('h3').textContent;
    const active = !department.value || department.value === name;
    let matches = 0;
    for (const item of group.querySelectorAll('a')) {
      const text = plain([item.textContent, item.dataset.note, name].join(' '));
      item.hidden = !active || !text.includes(term);
      if (!item.hidden) matches++;
    }
    group.hidden = !matches;
    total += matches;
  }
  empty.hidden = total > 0;
  tools.querySelector('output').value = tn(total, '{n} project', '{n} projects');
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
  screenLink.firstElementChild.alt = view.dataset.alt || view.textContent;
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
// During deferred script execution the browser may not have set :target yet.
const initialView = [...views].find(view => view.id && '#' + view.id === location.hash) || views[0];
filterTour(initialView.dataset.guide);
selectScreen(initialView);

const panels = [...document.querySelectorAll('.steps .panel')];
const reader = document.querySelector('.story-reader');
const perspectives = reader.querySelectorAll('details p');
const [prev, next] = reader.querySelectorAll('button');
const files = document.querySelectorAll('.order-file .evidence');
setupReader(document.querySelector('#reader'), [...document.querySelectorAll('.order-file a')].map(link => ({
  item: link, link, image: link.querySelector('img'), title: link.textContent.trim(),
})));
let current = 0;

function popEffect(element) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  element.animate([
    { opacity: 0, scale: 0.6 },
    { opacity: 1, scale: 1.12, offset: 0.12 },
    { opacity: 1, scale: 1, offset: 0.22 },
    { opacity: 1, scale: 1, offset: 0.75 },
    { opacity: 0, scale: 1 },
  ], 1150);
}

function showStep(index, playEffect = true) {
  panels[current].removeAttribute('aria-current');
  current = index;
  files.forEach((file, i) => { file.hidden = i !== current; });
  panels[current].setAttribute('aria-current', 'step');
  const caption = panels[current].nextElementSibling;
  for (const paragraph of perspectives) {
    paragraph.textContent = caption.dataset[paragraph.dataset.view] || caption.textContent;
  }
  reader.querySelector('output').value = t('Step {n} / {total}', { n: current + 1, total: panels.length });
  prev.disabled = current === 0;
  next.disabled = current === panels.length - 1;
  if (playEffect) popEffect(panels[current].querySelector('.sfx'));
}
panels.forEach((panel, i) => {
  panel.disabled = false;
  panel.nextElementSibling.hidden = true;
  panel.onclick = () => showStep(i);
});
prev.onclick = () => showStep(current - 1);
next.onclick = () => showStep(current + 1);
reader.hidden = false;
showStep(0, false);

// Each switch moves the cords of its color between the boxes outside and the cabinet.
const circuits = [...document.querySelectorAll('.circuits button')];
const wiring = document.querySelector('.wiring');
const cords = wiring.querySelector('svg');
const tangled = wiring.getAttribute('aria-label');
const master = document.querySelector('.master button');
const bringAll = master.textContent;
const count = document.querySelector('.master output');
const inHouse = new Set();

function updateBoard() {
  for (const button of circuits) {
    const on = inHouse.has(button);
    button.setAttribute('aria-checked', String(on));
    button.setAttribute('aria-description', button.querySelector(on ? 'span:last-child' : 'span').textContent);
    cords.querySelector('[data-circuit="' + button.dataset.cord + '"]').classList.toggle('in', on);
  }
  const all = inHouse.size === circuits.length;
  cords.classList.toggle('closed', all);
  wiring.setAttribute('aria-label', all
    ? t('The switchboard cabinet is closed and tidy. The four boxes outside are dark and unplugged. Only the internet and phone lines leave the cabinet.')
    : inHouse.size
      ? t('Some patch cords are coiled inside the switchboard cabinet, and their boxes outside are dark. The others still spill out.')
      : tangled);
  count.value = t('{n} of {total} in-house', { n: inHouse.size, total: circuits.length });
  master.textContent = all ? t('Reset switches') : bringAll;
}

for (const button of circuits) {
  button.disabled = false;
  button.setAttribute('role', 'switch');
  button.setAttribute('aria-label', button.querySelector('strong').textContent);
  button.onclick = () => {
    if (inHouse.has(button)) inHouse.delete(button);
    else inHouse.add(button);
    updateBoard();
  };
}
master.onclick = () => {
  const on = inHouse.size < circuits.length;
  if (on) circuits.forEach((button) => inHouse.add(button));
  else inHouse.clear();
  updateBoard();
};
document.querySelector('.patches p').hidden = false;
master.parentElement.hidden = false;
updateBoard();

// The last word of the headline starts on the apps and goes around the departments. It stays on the first one for who
// asks for less motion.
const roll = document.querySelector('.roll');
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');
const departments = [roll.textContent, t('shop.##moq'), t('office.##moq'), t('home.##moq'), t('docks.##moq'),
  t('tools.##moq'), t('code.##moq'), t('town.##moq'), t('show.##moq')];
let turn = 0;

function take(word, effect) {
  const element = document.createElement('span');
  element.className = 'take ' + effect;
  element.ariaHidden = 'true';
  // Three colors trail the word itself.
  element.append(...['i', 'i', 'i', 'b'].map((tag) => {
    const copy = document.createElement(tag);
    copy.textContent = word;
    return copy;
  }));
  return element;
}

const said = document.createElement('span');
said.className = 'said';
said.textContent = departments[0];
roll.replaceChildren(said, take(departments[0], ''));

const hold = document.createElement('button');
hold.type = 'button';
hold.className = 'hold';
hold.ariaPressed = 'false';
hold.ariaLabel = hold.title = t('Pause the headline');
hold.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z"/><path d="M2.5 1 11 6 2.5 11z"/></svg>';
hold.onclick = () => { hold.ariaPressed = String(hold.ariaPressed !== 'true'); };
document.querySelector('.intro .label').append(hold);

setInterval(() => {
  if (document.hidden || lessMotion.matches || hold.ariaPressed === 'true') return;
  turn = (turn + 1) % departments.length;
  for (const old of roll.querySelectorAll('.take')) {
    if (old.classList.contains('out')) old.remove();
    else old.className = 'take out';
  }
  roll.append(take(departments[turn], 'in'));
}, 3000);
