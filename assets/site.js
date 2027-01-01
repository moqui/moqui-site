// Shared navigation for the static MR pages. Keep the Java viewer independent.
const pages = [
  ['applications', t('Applications')],
  ['technology', t('Technology')],
  ['open-source', t('Open Source')],
  ['docs', t('Docs')],
  ['project', t('Project')],
  ['get', t('Get MR Moqui')],
];
const logo =
  '<a class="brand" href="/"><img src="/java/img/MoquiEmblem.png" alt="" width="46" height="37">MR Moqui</a>';
const header = document.querySelector('header');
const links = pages
  .map(
    ([path, name]) => {
      const current = location.pathname.replace(/index\.html$/, '') === '/' + path + '/';
      const get = path === 'get';
      return `<a href="/${path}/"${current ? ' aria-current="page"' : ''}${get ? ' class="button"' : ''}>${name}${get ? ' <span aria-hidden="true">→</span>' : ''}</a>`;
    },
  )
  .join('');
// Each language is a link to this page. The scripts read their text as they load, so the page loads again.
const languages = `<nav class="languages" aria-label="${t('Language')}">` + Object.entries(l10n.names).map(([code, name]) => {
  const url = new URL(location.href);
  url.searchParams.set('lang', code);
  const address = (url.pathname + url.search + url.hash).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<a href="${address}" lang="${l10n.tags[code]}" hreflang="${l10n.tags[code]}"${code === l10n.locale ? ' aria-current="true"' : ''}>${name}</a>`;
}).join('') + '</nav>';
header.innerHTML = `
  <a class="skip" href="#main">${t('Skip to content')}</a>
  <div class="wrap mast">
    ${logo}
    <button id="toggle" aria-expanded="false" aria-controls="menu">${t('Menu ☰')}</button>
    <div id="menu">
      <div class="utilities">
        <nav aria-label="${t('Community and editions')}">
          <a href="https://github.com/moqui/mr-moqui">${t('Source ↗')}</a>
          <a href="https://forum.moqui.org/">${t('Forum ↗')}</a>
          <a href="https://demo.moqui.org/">${t('Demo ↗')}</a>
          <a href="/java/">Moqui Java ↗</a>
        </nav>
        ${languages}
      </div>
      <nav aria-label="${t('Main')}">${links}</nav>
    </div>
  </div>`;
const toggle = header.querySelector('#toggle');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
toggle.onclick = () => menu(!header.classList.contains('open'));
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) menu(false);
});
document.addEventListener('click', (event) => {
  if (header.classList.contains('open') && (!header.contains(event.target) || event.target.closest('a'))) menu(false);
});
header.onkeydown = (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
};
document.querySelector('footer').innerHTML = `
  <div class="wrap">
    ${logo}
    <nav aria-label="${t('Resources')}">
      <h2>${t('Resources')}</h2>
      <a href="/docs/">${t('Documentation')}</a>
      <a href="/apps/">${t('Phone apps')}</a>
      <a href="/distributions/">${t('Builds by others')}</a>
      <a href="https://demo.moqui.org/">${t('Live demo ↗')}</a>
      <a href="/get/#shop">${t('Local Shop demo')}</a>
      <a href="/technology/#repos">${t('Repositories')}</a>
      <a href="/open-source/#notices">${t('Third-party credits')}</a>
    </nav>
    <nav aria-label="${t('Project')}">
      <h2>${t('Project')}</h2>
      <a href="/project/#expect">${t('What to expect')}</a>
      <a href="/project/#contribute">${t('Contribute')}</a>
      <a href="https://github.com/moqui/mr-moqui">${t('Source')}</a>
      <a href="https://github.com/moqui/mr-moqui/blob/master/SECURITY.md">${t('Security')}</a>
      <a href="https://github.com/moqui/mr-moqui/blob/master/LICENSE.md">${t('License')}</a>
    </nav>
    <nav aria-label="${t('Help')}">
      <h2>${t('Help')}</h2>
      <a href="https://forum.moqui.org/">${t('Forum')}</a>
      <a href="/project/#community">${t('Support')}</a>
      <a href="/docs/#migration">${t('Java migration')}</a>
      <a href="/java/">Moqui Java ↗</a>
    </nav>
  </div>`;
