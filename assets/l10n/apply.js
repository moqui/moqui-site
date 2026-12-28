// Translate the page in place. A sentence with links or other marks in it is one message with numbered tags:
//   Follow <a>the order</a> to <a2>the invoice</a2>.
// The page's own elements move into the translation, so addresses and code never come from a dictionary.
// check.py builds the same keys from the HTML. Change the two together.
{
  const SKIP = 'script, style, template, noscript, code, pre, kbd, [translate="no"]';
  const ATTRIBUTES = ['alt', 'aria-label', 'aria-description', 'placeholder', 'title', 'data-note', 'data-caption',
    'data-alt', 'data-app', 'data-tech', 'data-sound'];
  const isText = (node) => node.nodeType === Node.TEXT_NODE;
  const isElement = (node) => node.nodeType === Node.ELEMENT_NODE;
  const words = (text) => /\p{L}/u.test(text);
  const collapse = (text) => text.replace(/[ \t\r\n\f]+/g, ' ');
  // Text to translate somewhere inside, so not only a picture, a line break or a command.
  const speaks = (element) => !element.matches(SKIP) &&
    [...element.childNodes].some((node) => (isText(node) ? collapse(node.data).trim() : isElement(node) && speaks(node)));

  // The element's nodes without the pictures and marks before and after its text.
  function inner(element) {
    const nodes = [...element.childNodes].filter((node) => isText(node) || isElement(node));
    const silent = (node) => (isText(node) ? !collapse(node.data).trim() : !speaks(node) && !node.matches('code, kbd'));
    while (nodes.length && silent(nodes[0])) nodes.shift();
    while (nodes.length && silent(nodes.at(-1))) nodes.pop();
    return nodes;
  }

  function message(element) {
    const marks = new Map();
    const counts = {};
    const write = (nodes) => nodes.map((node) => {
      if (isText(node)) return collapse(node.data);
      if (!isElement(node)) return '';
      const tag = node.localName.toLowerCase();
      counts[tag] = (counts[tag] || 0) + 1;
      const name = tag + (counts[tag] > 1 ? counts[tag] : '');
      marks.set(name, node);
      return speaks(node) ? '<' + name + '>' + write([...node.childNodes]) + '</' + name + '>' : '<' + name + '/>';
    }).join('');
    const nodes = inner(element);
    return { nodes, marks, key: write(nodes).trim() };
  }

  // Put the translation's words around the page's own elements, or answer false when its tags are not the message's.
  function rebuild({ nodes, marks }, text) {
    const top = [];
    const stack = [{ children: top }];
    const used = new Set();
    for (const [part, close, name, empty] of text.matchAll(/<(\/?)([a-z][a-z0-9]*)(\/?)>|[^<]+/g)) {
      // An arrow stays on the line of the word before it.
      if (!name) stack.at(-1).children.push(part.replace(/ (?=[→↗↓↑←])/g, '\u00a0'));
      else if (close) {
        if (stack.length < 2 || stack.pop().name !== name) return false;
      } else {
        const element = marks.get(name);
        if (!element || used.has(name) || !empty !== speaks(element)) return false;
        used.add(name);
        const entry = { name, element, children: [] };
        stack.at(-1).children.push(entry);
        if (!empty) stack.push(entry);
      }
    }
    if (stack.length > 1 || used.size !== marks.size) return false;
    const place = (children) => children.map((child) => {
      if (typeof child === 'string') return child;
      if (child.children.length) child.element.replaceChildren(...place(child.children));
      return child.element;
    });
    const parent = nodes[0].parentNode;
    const before = isText(nodes[0]) && /^\s/.test(nodes[0].data) ? ' ' : '';
    const after = isText(nodes.at(-1)) && /\s$/.test(nodes.at(-1).data) ? ' ' : '';
    const end = document.createComment('');
    nodes.at(-1).after(end);
    for (const node of nodes) node.remove();
    end.before(before, ...place(top), after);
    end.remove();
    parent.normalize();
    return true;
  }

  function translate(element) {
    attributesOf(element);
    if (element.matches(SKIP)) return;
    if ([...element.childNodes].some((node) => isText(node) && collapse(node.data).trim())) {
      const unit = message(element);
      // Elements inside the sentence can have attributes of their own.
      for (const child of element.querySelectorAll('*')) {
        if (!child.closest('script, style, template, noscript')) attributesOf(child);
      }
      if (!words(unit.key)) return;
      const context = element.dataset.l10nCtx ? '##' + element.dataset.l10nCtx : '';
      const found = l10n.find(unit.key + context);
      if (found !== undefined && !rebuild(unit, found)) console.warn('The tags of a translation do not match: ' + unit.key);
    } else {
      for (const child of [...element.children]) translate(child);
    }
  }
  function attributesOf(element) {
    for (const name of ATTRIBUTES) {
      const text = element.getAttribute(name);
      if (!text || !words(text)) continue;
      const found = l10n.find(collapse(text).trim());
      if (found !== undefined) element.setAttribute(name, found);
    }
  }

  const title = document.querySelector('head title');
  document.title = l10n.find(collapse(title.textContent).trim()) ?? document.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = l10n.find(description.content) ?? description.content;
  // site.js writes the header and footer in the chosen language.
  for (const element of document.body.children) {
    if (!element.matches('header, footer')) translate(element);
  }
  // Words in the style sheets.
  for (const [name, text] of [['open', t('Open +')], ['close', t('Close −')], ['full-screen', t('View full screen ↗')]]) {
    document.documentElement.style.setProperty('--l10n-' + name, JSON.stringify(text));
  }
  document.documentElement.classList.remove('l10n-wait');
}
