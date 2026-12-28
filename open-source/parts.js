// The job tickets and the credits on the home page work independently of the snapshot.
const tickets = document.querySelector('.tabs');
const jobs = [...tickets.querySelectorAll('button')];
for (const job of jobs) {
  job.onclick = () => {
    for (const choice of jobs) {
      choice.setAttribute('aria-pressed', String(choice === job));
      document.getElementById(choice.getAttribute('aria-controls')).hidden = choice !== job;
    }
  };
}
tickets.hidden = false;

function element(tag, text, style) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (style) node.className = style;
  return node;
}

function link(text, url) {
  const a = element('a', text);
  a.href = url;
  return a;
}

function mark(project) {
  const stamp = element('span', null, 'mark');
  stamp.setAttribute('aria-hidden', 'true');
  if (project.logo) {
    const img = element('img');
    img.src = project.logo;
    img.alt = '';
    if (project.paper) img.className = 'paper';
    stamp.append(img);
  } else {
    stamp.textContent = project.name[0].toUpperCase();
  }
  return stamp;
}

function catalog({ projects, packages, sources, revisions }) {
  const panel = document.querySelector('#catalog');
  const rows = panel.querySelector('#records');
  const search = panel.querySelector('input');
  const [department, source, role] = panel.querySelectorAll('select');
  const [featured, all] = panel.querySelectorAll('.modes button');
  const output = panel.querySelector('output');
  const related = panel.querySelector('#related');
  const pages = panel.querySelector('.pages');
  const [previous, next] = pages.querySelectorAll('button');
  const pageSelect = element('select');
  pageSelect.setAttribute('aria-label', t('Jump to page'));
  pages.querySelector('span').replaceWith(pageSelect);
  const projectMap = new Map(projects.map(p => [p.name, p]));
  const number = n => l10n.number(n);
  const plain = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  let packageMode = false;
  let projectFilter = '';
  let page = 0;
  let matches = [];
  featured.querySelector('span').textContent = number(projects.length);
  all.querySelector('span').textContent = number(packages.length);
  for (const name of new Set(projects.map(p => p.group))) department.add(new Option(t(name), name));
  for (const key in sources) source.add(new Option(t(key), key));
  for (const name of new Set(packages.flatMap(p => Object.values(p.uses)))) role.add(new Option(t(name), name));

  const provenance = document.querySelector('#inputs');
  for (const [repo, rev] of Object.entries(revisions)) {
    provenance.append(link(repo + ' · ' + rev.slice(0, 9), 'https://github.com/moqui/' + repo + '/tree/' + rev));
  }
  const manifest = element('div');
  for (const [title, url] of Object.entries(sources)) manifest.append(link(t(title), url));
  provenance.append(manifest);

  for (const p of projects) p.records = [];
  for (const r of packages) {
    const project = projectMap.get(r.project);
    project?.records.push(r);
    r.search = [r.name, r.version, r.kind, r.license, r.project, project?.group, r.usedBy?.join(' '),
      r.git, ...Object.keys(r.uses)].join(' ').toLowerCase();
  }
  for (const p of projects) {
    p.search = plain([p.name, p.group, p.note, t(p.group), t(p.note), p.terms, ...p.records.map(r => r.search)].join(' '));
  }

  function packageLinks(r) {
    const links = element('div', null, 'destinations');
    if (r.git) {
      links.append(link(t('Git revision {revision} ↗', { revision: r.git.split('/').pop().slice(0, 8) }), r.git));
      if (r.upstream) links.append(link(t('Upstream ↗'), r.upstream));
    } else if (r.kind === 'Rust') {
      const version = r.uses.Desktop ? '' : '/' + r.version;
      links.append(link('crates.io ↗', 'https://crates.io/crates/' + r.name + version));
    } else if (r.kind === 'Artwork') {
      links.append(link(t('Project ↗'), r.upstream));
    } else if (r.kind === 'Program') {
      links.append(link(t('Project ↗'), projectMap.get(r.project).url));
    } else {
      links.append(link('npm ↗', 'https://www.npmjs.com/package/' + r.name + '/v/' + r.version));
      if (r.kind === 'Bundle') links.append(link(t('Third-party notices ↗'), sources[Object.keys(r.uses)[0]].replace('MANIFEST.json', 'NOTICES.md')));
    }
    return links;
  }

  function packageRow(r) {
    const entry = element('details', null, 'package');
    const summary = element('summary');
    summary.append(element('span', t(r.kind), 'kind'), element('b', r.name), element('span', r.version, 'version'),
      element('span', r.license || (r.kind === 'Program' ? t('Project terms') : t('See source')), 'license'));
    entry.append(summary);
    const body = element('div', null, 'info');
    const project = projectMap.get(r.project);
    if (project) body.append(element('p', t(project.note)));
    const uses = element('div', null, 'destinations');
    for (const [name, relation] of Object.entries(r.uses)) {
      uses.append(link(t(name) + ' · ' + t(relation) + ' ↗', sources[name]));
    }
    body.append(uses);
    if (r.usedBy) body.append(element('p', t('Requested by {names}', { names: r.usedBy.join(', ') })));
    if (r.uses.Desktop) body.append(element('p', t('Desktop manifest requirement. The exact version depends on the generated build.')));
    body.append(packageLinks(r));
    entry.append(body);
    return entry;
  }

  function projectRow(p) {
    const entry = element('details', null, 'project');
    const summary = element('summary');
    summary.append(mark(p), element('b', p.name), element('span', t(p.group), 'department'), element('span', t(p.note), 'note'));
    const body = element('div', null, 'info');
    const links = element('div', null, 'destinations');
    links.append(link(t('Visit project ↗'), p.url));
    if (p.driver) links.append(link(t('Rust driver ↗'), p.driver));
    if (p.fork) links.append(link(p.driver ? t('Moqui driver fork ↗') : t('Moqui fork ↗'), p.fork));
    if (p.termsUrl) links.append(link(t('License details ↗'), p.termsUrl));
    if (p.records.length) {
      const button = element('button', tn(p.records.length, 'See {n} record →', 'See {n} records →'));
      button.onclick = () => {
        clear();
        projectFilter = p.name;
        view(true);
        moveToResults();
      };
      links.append(button);
    }
    body.append(links);
    body.append(element('p', t('Project terms · {terms}', { terms: p.terms })));
    entry.append(summary, body);
    return entry;
  }

  function moveToResults() {
    output.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  }

  function render() {
    const size = packageMode ? 20 : 10;
    const start = page * size;
    const count = Math.ceil(matches.length / size);
    const slice = matches.slice(start, start + size);
    const total = packageMode ? tn(matches.length, '{n} record', '{n} records') : tn(matches.length, '{n} project', '{n} projects');
    output.value = count < 2 ? total :
      t('{first}–{last} of {total}', { first: number(start + 1), last: number(start + slice.length), total });
    rows.replaceChildren(...slice.map(packageMode ? packageRow : projectRow));
    if (!matches.length) {
      rows.append(element('p', packageMode ? t('No matches. Try another search or reset the filters.') :
        t('No featured projects match. Try Package records for the full index.')));
    }
    pages.hidden = count < 2;
    pageSelect.replaceChildren();
    for (let i = 0; i < count; i++) pageSelect.add(new Option(t('Page {n} of {total}', { n: i + 1, total: count }), i));
    pageSelect.value = page;
    previous.disabled = page === 0;
    next.disabled = page + 1 >= count;
  }

  function filter() {
    page = 0;
    related.hidden = !projectFilter;
    related.textContent = projectFilter + ' ×';
    related.setAttribute('aria-label', t('Remove project filter for {name}', { name: projectFilter }));
    const words = plain(search.value.trim()).split(/\s+/);
    matches = (packageMode ? packages : projects).filter(item => {
      if (!words.every(word => item.search.includes(word))) return false;
      if (!packageMode) return !department.value || item.group === department.value;
      if (projectFilter && item.project !== projectFilter) return false;
      return Object.entries(item.uses).some(([key, value]) =>
        (!source.value || source.value === key) && (!role.value || role.value === value));
    });
    render();
  }
  function view(showPackages) {
    packageMode = showPackages;
    if (!packageMode) projectFilter = '';
    all.setAttribute('aria-pressed', String(packageMode));
    featured.setAttribute('aria-pressed', String(!packageMode));
    department.parentElement.hidden = packageMode;
    source.parentElement.hidden = role.parentElement.hidden = !packageMode;
    filter();
  }
  function clear() {
    projectFilter = search.value = source.value = role.value = department.value = '';
  }
  function turn(n) {
    page = n;
    render();
    moveToResults();
  }
  search.oninput = department.onchange = source.onchange = role.onchange = filter;
  featured.onclick = () => view(false);
  all.onclick = () => view(true);
  previous.onclick = () => turn(page - 1);
  next.onclick = () => turn(page + 1);
  pageSelect.onchange = () => turn(Number(pageSelect.value));
  related.onclick = () => { projectFilter = ''; filter(); search.focus(); };
  panel.querySelector('#clear').onclick = () => { clear(); filter(); search.focus(); };
  view(false);
  panel.hidden = false;
  document.querySelector('#fallback').hidden = true;
}

fetch('inventory.json')
  .then(response => response.json())
  .then(catalog)
  .catch(() => {
    document.querySelector('#fallback span').textContent = t('The search index could not load. Reload the page to try again.');
  });
