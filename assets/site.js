// Shared navigation for the static MR pages. Keep the Java viewer independent.
const pages = [
  ['applications', 'Applications'],
  ['technology', 'Technology'],
  ['open-source', 'Open Source'],
  ['docs', 'Docs'],
  ['project', 'Project'],
];
const logo =
  '<a class="brand" href="/"><img src="/java/img/MoquiEmblem.png" alt="" width="46" height="37">MR Moqui</a>';
const header = document.querySelector('header');
const links = pages
  .map(
    ([path, name]) =>
      `<a href="/${path}/" ${location.pathname === '/' + path + '/' ? 'aria-current="page"' : ''}>${name}</a>`,
  )
  .join('');
header.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="wrap mast">
    ${logo}
    <button id="toggle" aria-expanded="false" aria-controls="menu">Menu ☰</button>
    <nav id="menu" aria-label="Main">
      ${links}
      <a class="java" href="/java/">Moqui Java ↗</a>
      <a class="button" href="/get/">Get MR Moqui <span>→</span></a>
    </nav>
  </div>`;
const toggle = header.querySelector('#toggle');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
toggle.onclick = () => menu(!header.classList.contains('open'));
header.onkeydown = (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
};
document.querySelector('footer').innerHTML = `
  <div class="wrap">
    ${logo}
    <nav aria-label="More links">
      <a href="https://github.com/moqui/mr-moqui">Source</a>
      <a href="https://forum.moqui.org/">Forum</a>
      <a href="https://github.com/moqui/mr-moqui/blob/master/SECURITY.md">Security</a>
      <a href="https://github.com/moqui/mr-moqui/blob/master/LICENSE.md">License</a>
      <a href="/java/">Moqui Java ↗</a>
    </nav>
  </div>`;
