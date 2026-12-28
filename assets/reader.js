// Leave the original links usable without JavaScript and for opening new tabs.
function setupReader(reader, screens) {
  const viewport = reader.querySelector('.viewport');
  const [previous, next, zoom, closeReader] = reader.querySelectorAll('button');
  let currentScreen;

  function setZoom(actual) {
    viewport.classList.toggle('zoomed', actual);
    zoom.textContent = actual ? t('Fit to window') : t('Actual size');
    // Start at the drawer's left edge so the approval controls are visible on phones.
    const drawer = actual && screens[currentScreen].item.id === 'assist';
    viewport.scrollTo(drawer ? viewport.scrollWidth / 2 : 0, 0);
  }

  function showScreen(index) {
    if (!screens[index]) return;
    currentScreen = index;
    const screen = screens[index];
    const image = viewport.querySelector('img');
    image.alt = screen.image.alt;
    image.src = screen.link.href;
    reader.querySelector('output').value = (index + 1) + ' / ' + screens.length + ' · ' + screen.title;
    previous.disabled = index === 0;
    next.disabled = index === screens.length - 1;
    setZoom(false);
    if (!reader.open) reader.showModal();
  }

  for (const screen of screens) {
    screen.link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      showScreen(screens.indexOf(screen));
    });
  }
  previous.onclick = () => showScreen(currentScreen - 1);
  next.onclick = () => showScreen(currentScreen + 1);
  zoom.onclick = () => setZoom(!viewport.classList.contains('zoomed'));
  viewport.querySelector('img').onclick = zoom.onclick;
  closeReader.onclick = () => reader.close();
  reader.onkeydown = (event) => {
    if (viewport.classList.contains('zoomed')) return;
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  };
  return showScreen;
}
