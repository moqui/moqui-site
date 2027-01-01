// Search guide titles, paths and individual sections. All reading links also work without this index.
function openDesk(docs) {
  const form = document.querySelector('.clerk form');
  const input = form.elements.q;
  const results = document.querySelector('#results');
  const count = results.querySelector('h2');
  const repository = results.querySelector('select');
  const list = results.querySelector('ul');
  const more = results.querySelector('#more');
  const all = form.querySelector('#all');
  let matches = [];

  for (const repo of new Set(docs.map(doc => doc.repo))) repository.add(new Option(repo, repo));
  all.textContent = t('All {n}', { n: docs.length });
  // Accents do not count: “moq” finds “mōq”.
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // The desk calls the "Calc mode" chapter "CalcGrid spreadsheets". Accept both names.
  const labels = new Map([...document.querySelectorAll('.manuals a')].map(a => [
    a.href.replace(/^(https:\/\/github\.com\/moqui\/[^/#]+)#/, '$1/blob/master/README.md#'), a.textContent
  ]));
  for (const doc of docs) {
    doc.url = 'https://github.com/moqui/' + doc.repo + '/blob/master/' + doc.path;
    doc.name = normalize(doc.title);
    doc.key = normalize([doc.repo, doc.path, doc.title, labels.get(doc.url)].join(' '));
    for (const section of doc.sections) {
      const alias = labels.get(doc.url + '#' + section[1]);
      section.push(normalize([alias, section[0]].join(' ')));
      if (alias) section[0] = alias;
    }
  }

  function find(query) {
    const words = query.split(' ');
    matches = [];
    for (const doc of docs) {
      if (repository.value && doc.repo !== repository.value) continue;
      // A term like "BOSS" may identify a manual and "picking" a chapter in it.
      const missing = words.filter(word => !(' ' + doc.key).includes(' ' + word));
      const hits = query ? doc.sections.filter(([, , heading]) =>
        missing.length ? missing.every(word => (' ' + heading).includes(' ' + word)) : heading.includes(query)) : [];
      if (missing.length && !hits.length) continue;
      let score = 0;
      if (query) {
        // Prefer the desk's shortcuts and screen help for broad queries like "Shop".
        if (doc.name === query) score = 7;
        else if (doc.name.includes(query)) score = 6;
        else if (hits.some(([, slug]) => labels.has(doc.url + '#' + slug))) score = 5;
        else if (hits.some(([, , heading]) => heading === query)) score = 4;
        else if (!missing.length) score = 3;
        else if (hits.some(([, , heading]) => heading.startsWith(query))) score = 2;
        else score = 1;
        if (doc.path.includes('/screen/')) score += 0.5;
      }
      matches.push({doc, hits, score});
    }
    matches.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, 'en'));
  }

  function link(label, href) {
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.textContent = label;
    return anchor;
  }

  function showMore() {
    const start = list.children.length;
    for (const {doc, hits} of matches.slice(start, start + 10)) {
      const row = document.createElement('li');
      const path = document.createElement('small');
      path.textContent = doc.repo + ' / ' + doc.path;
      row.append(path, link(doc.title + ' ↗', doc.url));
      if (hits.length) {
        const links = document.createElement('div');
        for (const [name, slug] of hits.slice(0, 4)) links.append(link(name, doc.url + '#' + slug));
        row.append(links);
      }
      list.append(row);
    }
    more.hidden = list.children.length >= matches.length;
    if (start) list.children[start].querySelector('a').focus();
  }

  function search(browse = false) {
    const text = input.value.trim();
    results.hidden = !text && !browse && !repository.value;
    const url = new URL(location.href);
    url.hash = '';
    if (results.hidden) url.searchParams.delete('q');
    else url.searchParams.set('q', text);
    if (repository.value) url.searchParams.set('repo', repository.value);
    else url.searchParams.delete('repo');
    history.replaceState(null, '', url);
    if (results.hidden) return;
    find(normalize(text));
    count.textContent = tn(matches.length, '{n} document', '{n} documents');
    list.replaceChildren();
    showMore();
    if (!matches.length) {
      const empty = document.createElement('li');
      empty.textContent = t('No matches. Try a shorter title, a section heading or a different repository.');
      list.append(empty);
    }
  }

  function clear() {
    input.value = repository.value = '';
    search();
    input.focus();
  }

  more.onclick = showMore;
  results.querySelector('#clear').onclick = clear;
  input.oninput = () => search();
  input.onkeydown = event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      clear();
    }
  };
  repository.onchange = () => search(true);
  form.onsubmit = event => {
    event.preventDefault();
    search(true);
    count.focus({preventScroll: true});
    form.scrollIntoView({block: 'start'});
  };
  for (const button of form.querySelectorAll('.suggestions button')) {
    button.onclick = () => {
      input.value = button === all ? '' : button.dataset.q || button.textContent;
      repository.value = '';
      form.requestSubmit();
    };
  }

  form.hidden = false;
  document.querySelector('#prompt').hidden = false;
  document.querySelector('#fallback').hidden = true;
  const params = new URLSearchParams(location.search);
  if (params.has('q')) {
    input.value = params.get('q');
    repository.value = params.get('repo') || '';
    search(true);
  }
}

fetch('/docs/catalog.json')
  .then(response => response.json())
  .then(openDesk)
  .catch(() => {
    document.querySelector('#fallback').prepend(t('Search is unavailable.') + ' ');
  });
