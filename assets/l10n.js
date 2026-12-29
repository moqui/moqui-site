// Pick a language before the page draws. English stays in the HTML and is the key of every translation, so text
// without a translation shows as English. A page names its dictionaries: <script src="/assets/l10n.js" data-l10n="home credits">
const l10n = {
  names: { en: 'English', es: 'Español', zh: '中文' },
  tags: { en: 'en', es: 'es', zh: 'zh-Hans' },
  locale: 'en',
  messages: {},
  missing: new Set(),
  add(messages) { Object.assign(this.messages, messages); },
  find(text) {
    const found = this.messages[text];
    if (found === undefined && this.locale !== 'en') this.missing.add(text);
    return found;
  },
  number(value) { return value.toLocaleString(this.tags[this.locale]); },
};

// t('Step {n} of {total}', {n: 1, total: 4}). Write the text out in full at each call, where assets/l10n/check.py finds it.
function t(text, values = {}) {
  // Words after ## tell two uses of the same English apart.
  const found = l10n.find(text) ?? text.split('##')[0];
  return found.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
}

// tn(3, '{n} project', '{n} projects'). A language without a singular uses the second.
function tn(n, one, other, values = {}) {
  const single = l10n.locale === 'zh' ? false : n === 1;
  return t(single ? one : other, { ...values, n: l10n.number(n) });
}

(() => {
  // The 404 page also shows the Java wiki, which is in English only.
  if (/^\/(?:java|docs\/(?:framework|mantle|apps|moqui)|m\/(?:docs|alldocs))(?:\/|$)/.test(location.pathname)) return;
  const supported = (tag) => {
    const language = String(tag || '').toLowerCase().split(/[-_]/)[0];
    return Object.hasOwn(l10n.names, language) ? language : null;
  };
  let saved = null;
  const asked = supported(new URLSearchParams(location.search).get('lang'));
  try {
    if (asked) localStorage.setItem('language', asked);
    saved = supported(localStorage.getItem('language'));
  } catch { /* Without storage, the address and the browser still say which language to use. */ }
  l10n.locale = asked || saved || (navigator.languages || []).map(supported).find(Boolean) || 'en';
  if (l10n.locale === 'en') return;
  const root = document.documentElement;
  root.lang = l10n.tags[l10n.locale];
  // Keep the English from flashing by while the dictionaries load.
  root.classList.add('l10n-wait');
  setTimeout(() => root.classList.remove('l10n-wait'), 2500);
  // Written while the head is read, these deferred scripts run in this order and before the page's own.
  const files = ['common', ...document.currentScript.dataset.l10n.split(' ').filter(Boolean)];
  for (const src of [...files.map((name) => l10n.locale + '/' + name + '.js'), 'apply.js']) {
    document.write('<script defer src="/assets/l10n/' + src + '?v=2"><\/script>');
  }
})();
