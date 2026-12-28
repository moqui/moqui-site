const platform = document.querySelector('.platform [role=group]');
const [unix, windows] = platform.querySelectorAll('button');
const examples = Array.from(document.querySelectorAll('main code'), (code) => ({
  code,
  original: code.textContent,
}));

function showCommands(forWindows) {
  unix.setAttribute('aria-pressed', String(!forWindows));
  windows.setAttribute('aria-pressed', String(forWindows));
  document.getElementById('unix').hidden = forWindows;
  document.getElementById('windows').hidden = !forWindows;
  for (const { code, original } of examples) {
    code.textContent = forWindows ? original.replaceAll('./moq', '.\\moq.cmd') : original;
  }
}

unix.onclick = () => showCommands(false);
windows.onclick = () => showCommands(true);
platform.hidden = false;

for (const block of document.querySelectorAll('.console')) {
  const code = block.querySelector('code');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = t('Copy');
  button.setAttribute('aria-live', 'polite');
  let reset;
  button.onclick = async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = t('Copied!');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = t('Selected');
    }
    reset = setTimeout(() => (button.textContent = t('Copy')), 2000);
  };
  block.append(button);
}
