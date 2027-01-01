"""Check the translations of the MR pages. Changes nothing.

  python3 assets/l10n/check.py                 report on every language
  python3 assets/l10n/check.py --missing es    print the missing messages of a language as JSON, by dictionary
  python3 assets/l10n/check.py --keys          print every message as JSON, by dictionary
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]
LOCALES = ('es', 'zh')
PAGES = {'home': 'index.html', '404': '404.html', **{name: name + '/index.html' for name in (
    'applications', 'technology', 'open-source', 'docs', 'project', 'get', 'apps', 'distributions')}}
SCRIPTS = {'common': ['assets/site.js', 'assets/reader.js', 'assets/l10n/apply.js'], 'home': ['assets/home.js'],
           'applications': ['applications/tour.js'], 'get': ['get/setup.js'], 'docs': ['docs/desk.js'],
           'open-source': ['open-source/parts.js']}
VOID = set('area base br col embed hr img input link meta source track wbr'.split())
SKIP = {'script', 'style', 'template', 'noscript', 'code', 'pre', 'kbd'}
ATTRIBUTES = ('alt', 'aria-label', 'aria-description', 'placeholder', 'title', 'data-note', 'data-caption',
              'data-alt', 'data-app', 'data-tech', 'data-sound')
# Words mr-l10n keeps out of its packs (docs/Voice.md and crates/moqui-core/src/l10n_tests.rs).
BANNED = {'es': re.compile(r'\b(ordenador(es)?|ficheros?|vosotros|móvil(es)?|tú|tus?)\b', re.I),
          'zh': re.compile('軟體|資訊|預設|檔案|設定|網路|程式|視窗|螢幕|滑鼠|資料|帐户|定单|装运|你|[，。]\\s')}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.children = tag, attrs, parent, []


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.root = self.node = Node('', {}, None)
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        node = Node(tag, {name: value or '' for name, value in attrs}, self.node)
        self.node.children.append(node)
        if tag not in VOID:
            self.node = node

    def handle_startendtag(self, tag, attrs):
        self.node.children.append(Node(tag, {name: value or '' for name, value in attrs}, self.node))

    def handle_endtag(self, tag):
        if self.node.tag != tag:
            raise ValueError(f'<{self.node.tag}> is closed by </{tag}> at {self.getpos()}')
        self.node = self.node.parent

    def handle_data(self, text):
        self.node.children.append(text)


def collapse(text):
    return re.sub(r'[ \t\r\n\f]+', ' ', text)


def words(text):
    return any(char.isalpha() for char in text)


def skipped(node):
    return node.tag in SKIP or node.attrs.get('translate') == 'no'


def speaks(node):
    return not skipped(node) and any(
        collapse(child).strip(' ') if isinstance(child, str) else speaks(child) for child in node.children)


def message(element):
    counts = {}

    def silent(node):
        if isinstance(node, str):
            return not collapse(node).strip(' ')
        return not speaks(node) and node.tag not in ('code', 'kbd')

    def write(nodes):
        parts = []
        for node in nodes:
            if isinstance(node, str):
                parts.append(collapse(node))
                continue
            counts[node.tag] = counts.get(node.tag, 0) + 1
            name = node.tag + (str(counts[node.tag]) if counts[node.tag] > 1 else '')
            parts.append(f'<{name}>{write(node.children)}</{name}>' if speaks(node) else f'<{name}/>')
        return ''.join(parts)

    nodes = list(element.children)
    while nodes and silent(nodes[0]):
        nodes.pop(0)
    while nodes and silent(nodes[-1]):
        nodes.pop()
    return write(nodes).strip()


def descendants(node):
    for child in node.children:
        if not isinstance(child, str) and child.tag not in ('script', 'style', 'template', 'noscript'):
            yield child
            yield from descendants(child)


def find(node, tag):
    return next(child for child in descendants(node) if child.tag == tag)


def of_page(path):
    """The messages of a page, in order, and the dictionaries it loads."""
    root = Page((SITE / path).read_text(encoding='utf-8')).root
    keys = []

    def attributes(node):
        keys.extend(collapse(node.attrs[name]).strip() for name in ATTRIBUTES if words(node.attrs.get(name, '')))

    def translate(node):
        attributes(node)
        if skipped(node):
            return
        if any(isinstance(child, str) and collapse(child).strip(' ') for child in node.children):
            for child in descendants(node):
                attributes(child)
            key = message(node)
            if words(re.sub(r'<[^>]*>', '', key)):
                context = node.attrs.get('data-l10n-ctx')
                keys.append(key + ('##' + context if context else ''))
        else:
            for child in node.children:
                if not isinstance(child, str):
                    translate(child)

    html = next(child for child in root.children if not isinstance(child, str) and child.tag == 'html')
    head = next(child for child in html.children if not isinstance(child, str) and child.tag == 'head')
    keys.append(collapse(find(head, 'title').children[0]).strip())
    loads = None
    for node in [child for child in head.children if not isinstance(child, str)]:
        if node.tag == 'meta' and node.attrs.get('name') == 'description':
            keys.append(node.attrs['content'])
        if node.tag == 'script' and node.attrs.get('src', '').startswith('/assets/l10n.js'):
            loads = ['common', *node.attrs['data-l10n'].split()]
    if loads is None:
        raise ValueError(f'{path} does not load /assets/l10n.js')
    body = find(html, 'body')
    for node in body.children:
        if not isinstance(node, str) and node.tag not in ('header', 'footer'):
            translate(node)
    return keys, loads


STRING = r"'((?:[^'\\]|\\.)*)'"


def of_script(path):
    text = (SITE / path).read_text(encoding='utf-8')
    found = [match[1] for match in re.finditer(r"(?<![\w.])t\(\s*" + STRING, text)]
    for match in re.finditer(r"(?<![\w.])tn\([^'\n]*,\s*" + STRING + r",\s*" + STRING, text):
        found += match.groups()
    calls = len(re.findall(r"(?<![\w.])(?<!function )tn?\(", text))
    dynamic = len(re.findall(r"(?<![\w.])t\(\s*(?!')", text))
    return [key.replace("\\'", "'") for key in found], calls, dynamic


def credits():
    """The notes and groups of the projects, which the homepage and the Open Source page share."""
    data = json.loads((SITE / 'open-source/inventory.json').read_text(encoding='utf-8'))
    labels = [value for project in data['projects'] for value in (project['group'], project['note'])]
    index = [*data['sources'], *(role for package in data['packages'] for role in package['uses'].values()),
             *(package['kind'] for package in data['packages'])]
    return labels, index


def collect():
    """Every message by the dictionary it belongs in: common for one that several pages share."""
    where = {}
    loads = {}
    for name, path in PAGES.items():
        keys, loads[name] = of_page(path)
        for key in keys:
            where.setdefault(key, []).append(name)
    for name, paths in SCRIPTS.items():
        for path in paths:
            for key in of_script(path)[0]:
                where.setdefault(key, []).append(name)
    labels, index = credits()
    for key in index:
        where.setdefault(key, []).append('open-source')
    messages = {}
    for key, names in where.items():
        group = 'credits' if key in labels else names[0] if len(set(names)) == 1 else 'common'
        messages.setdefault(group, []).append(key)
    for key in labels:
        if key not in where:
            messages.setdefault('credits', []).append(key)
    return {group: list(dict.fromkeys(keys)) for group, keys in messages.items()}, loads


def dictionary(locale, group):
    path = HERE / locale / (group + '.js')
    if not path.is_file():
        return {}
    text = path.read_text(encoding='utf-8')
    body = re.search(r'^l10n\.add\((\{.*\})\);\s*$', text, re.S | re.M)
    pairs = json.loads(body[1], object_pairs_hook=list)
    if len(dict(pairs)) != len(pairs):
        names = [name for name, _ in pairs]
        raise ValueError(f'{path} has a message twice: {[n for n in set(names) if names.count(n) > 1]}')
    return dict(pairs)


def unchanged(locale):
    path = HERE / locale / 'unchanged.txt'
    return set(path.read_text(encoding='utf-8').splitlines()) if path.is_file() else set()


def marks(text):
    return sorted(re.findall(r'</?[a-z][a-z0-9]*/?>|\{\w+\}', text))


def main():
    messages, loads = collect()
    if '--keys' in sys.argv:
        print(json.dumps(messages, ensure_ascii=False, indent=1))
        return 0
    if '--missing' in sys.argv:
        locale = sys.argv[sys.argv.index('--missing') + 1]
        same = unchanged(locale)
        missing = {group: [key for key in keys if key not in dictionary(locale, group) and key not in same]
                   for group, keys in messages.items()}
        print(json.dumps({group: keys for group, keys in missing.items() if keys}, ensure_ascii=False, indent=1))
        return 0
    problems = 0

    def report(kind, text):
        nonlocal problems
        problems += 1
        print(f'{kind}: {text}')

    for name, groups in loads.items():
        wanted = {'credits'} if name in ('home', 'open-source') else set()
        if set(groups) != {'common', name, *wanted}:
            report('dictionaries', f'{PAGES[name]} loads {groups}')
    for locale in LOCALES:
        same = unchanged(locale)
        every = {key for keys in messages.values() for key in keys}
        for key in same - every:
            report(f'{locale} unchanged', f'no such message: {key[:90]}')
        for group in sorted({*messages, *(path.stem for path in (HERE / locale).glob('*.js'))}):
            translated = dictionary(locale, group)
            keys = messages.get(group, [])
            for key in keys:
                if key not in translated and key not in same:
                    report(f'{locale}/{group} missing', key[:110])
            for key, text in translated.items():
                if key not in keys:
                    report(f'{locale}/{group} not used', key[:110])
                elif marks(key) != marks(text):
                    report(f'{locale}/{group} tags or values differ', key[:110])
                elif text == key:
                    report(f'{locale}/{group} is the English (list it in unchanged.txt)', key[:110])
                if not text.strip():
                    report(f'{locale}/{group} empty', key[:110])
                if BANNED[locale].search(text):
                    report(f'{locale}/{group} wording', f'{BANNED[locale].search(text)[0]} in {text[:90]}')
    print(f"{sum(map(len, messages.values()))} messages, {problems} problems")
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
