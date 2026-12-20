// Shared navigation for the static MR pages. Keep the Java viewer independent.
const pages = [
  ['applications', 'Applications'],
  ['technology', 'Technology'],
  ['open-source', 'Open Source'],
  ['docs', 'Docs'],
  ['project', 'Project'],
  ['get', 'Get MR Moqui'],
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
header.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="wrap mast">
    ${logo}
    <button id="toggle" aria-expanded="false" aria-controls="menu">Menu ☰</button>
    <div id="menu">
      <nav class="utilities" aria-label="Community and editions">
        <a href="https://github.com/moqui/mr-moqui">Source ↗</a>
        <a href="https://forum.moqui.org/">Forum ↗</a>
        <a href="https://demo.moqui.org/">Demo ↗</a>
        <a href="/java/">Moqui Java ↗</a>
      </nav>
      <nav aria-label="Main">${links}</nav>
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
    <nav aria-label="Resources">
      <h2>Resources</h2>
      <a href="/docs/">Documentation</a>
      <a href="/apps/">Phone apps</a>
      <a href="https://demo.moqui.org/">Live demo ↗</a>
      <a href="/get/#shop">Local Shop demo</a>
      <a href="/technology/#repos">Repositories</a>
      <a href="/open-source/#notices">Third-party credits</a>
    </nav>
    <nav aria-label="Project">
      <h2>Project</h2>
      <a href="/project/#contribute">Contribute</a>
      <a href="https://github.com/moqui/mr-moqui">Source</a>
      <a href="https://github.com/moqui/mr-moqui/blob/master/SECURITY.md">Security</a>
      <a href="https://github.com/moqui/mr-moqui/blob/master/LICENSE.md">License</a>
    </nav>
    <nav aria-label="Help">
      <h2>Help</h2>
      <a href="https://forum.moqui.org/">Forum</a>
      <a href="/project/#community">Support</a>
      <a href="/docs/#migration">Java migration</a>
      <a href="/java/">Moqui Java ↗</a>
    </nav>
  </div>`;
