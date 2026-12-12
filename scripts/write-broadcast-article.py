"""Write «Как создать рассылку» (scripts/broadcast_article.py) into the static export.

For ru, uk and en it rewrites the article body and table of contents in index.html (SSR markup and the
inline RSC payload), index.txt and the __PAGE__ payload, the llms.mdx file and llms-full.txt, and it
writes the page's search documents to /tmp/broadcast-search-docs.json for build-search-index.mjs --docs.

Usage: python3 scripts/write-broadcast-article.py
"""
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
from broadcast_article import ARTICLE, IMAGES  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
BASE = '/help-center-preview'
SLUG = 'broadcasts/how-to-create-a-broadcast'
PAGE_FILE = '__next.$d$lang.$oc$slug.__PAGE__.txt'


def slugify(text):
    """github-slugger, which Fumadocs uses for heading ids."""
    text = text.lower()
    text = re.sub(r'[^\w\- ]', '', text)
    return text.replace(' ', '-')


# ---------- inline text: **bold** and [text](href) ----------
TOKEN = re.compile(r'\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)')


def parse_inline(text):
    out, pos = [], 0
    for m in TOKEN.finditer(text):
        if m.start() > pos:
            out.append(('t', text[pos:m.start()]))
        if m.group(1) is not None:
            out.append(('b', m.group(1)))
        else:
            out.append(('a', m.group(2), m.group(3)))
        pos = m.end()
    if pos < len(text):
        out.append(('t', text[pos:]))
    return out


def full_href(href):
    return BASE + href if href.startswith('/') else href


def inline_rsc(text):
    nodes = []
    for n in parse_inline(text):
        if n[0] == 't':
            nodes.append(n[1])
        elif n[0] == 'b':
            nodes.append(['$', 'strong', None, {'children': n[1]}])
        else:
            nodes.append(['$', 'a', None, {'href': full_href(n[2]), 'children': n[1]}])
    return nodes[0] if len(nodes) == 1 and isinstance(nodes[0], str) else nodes


def inline_html(text):
    out = []
    for n in parse_inline(text):
        if n[0] == 't':
            out.append(html.escape(n[1], quote=False))
        elif n[0] == 'b':
            out.append('<strong>' + html.escape(n[1], quote=False) + '</strong>')
        else:
            out.append('<a href="' + html.escape(full_href(n[2])) + '">' + html.escape(n[1], quote=False) + '</a>')
    return ''.join(out)


def plain(text):
    return re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', text)


# ---------- renderers ----------
def rsc_body(lang, blocks, H, I):
    def block(b):
        kind = b[0]
        if kind == 'p':
            return ['$', 'p', None, {'children': inline_rsc(b[1])}]
        if kind == 'h2':
            return ['$', '$L' + H, None, {'as': 'h2', 'id': slugify(b[1]), 'children': b[1]}]
        if kind == 'img':
            alt, src, w, h = IMAGES[lang][b[1]]
            return ['$', 'p', None, {'children': ['$', '$L' + I, None, {'alt': alt, 'src': {'src': src, 'width': w, 'height': h}}]}]
        if kind == 'ul':
            kids = ['\n']
            for item in b[1]:
                c = inline_rsc(item)
                kids += [['$', 'li', None, {'children': c if isinstance(c, list) else c}], '\n']
            return ['$', 'ul', None, {'children': kids}]
        if kind == 'steps':
            steps = []
            for title, inner in b[1]:
                kids = [['$', '$L' + H, None, {'as': 'h3', 'id': slugify(title), 'children': title}]]
                for x in inner:
                    kids += ['\n', block(x)]
                steps.append(['$', 'div', None, {'className': 'fd-step', 'children': kids}])
            return ['$', 'div', None, {'className': 'fd-steps', 'children': steps}]
        raise ValueError(kind)
    out = []
    for i, b in enumerate(blocks):
        if i:
            out.append('\n')
        out.append(block(b))
    return out


def heading_html(tag, text, template):
    hid = slugify(text)
    return (template.replace('{TAG}', tag).replace('{ID}', html.escape(hid))
            .replace('{TEXT}', html.escape(text, quote=False)))


def html_body(lang, blocks, template):
    def block(b):
        kind = b[0]
        if kind == 'p':
            return '<p>' + inline_html(b[1]) + '</p>'
        if kind == 'h2':
            return heading_html('h2', b[1], template)
        if kind == 'img':
            alt, src, w, h = IMAGES[lang][b[1]]
            return ('<p><span data-rmiz=""><span data-rmiz-content="not-found" style="visibility:visible"><img src="' + src
                    + '" alt="' + html.escape(alt) + '" width="' + str(w) + '" height="' + str(h) + '" class="kb-shot-img"/></span></span></p>')
        if kind == 'ul':
            return '<ul>' + ''.join('<li>' + inline_html(x) + '</li>' for x in b[1]) + '</ul>'
        if kind == 'steps':
            return '<div class="fd-steps">' + ''.join(
                '<div class="fd-step">' + heading_html('h3', t, template) + '\n' + '\n'.join(block(x) for x in inner) + '</div>'
                for t, inner in b[1]) + '</div>'
        raise ValueError(kind)
    return '\n'.join(block(b) for b in blocks)


def markdown(lang, blocks):
    def block(b):
        kind = b[0]
        if kind == 'p':
            return b[1]
        if kind == 'h2':
            return '## ' + b[1]
        if kind == 'img':
            alt, src, _, _ = IMAGES[lang][b[1]]
            return '![' + alt + '](' + src + ')'
        if kind == 'ul':
            return '\n'.join('- ' + x for x in b[1])
        if kind == 'steps':
            return '\n\n'.join('### ' + t + '\n\n' + '\n\n'.join(block(x) for x in inner) for t, inner in b[1])
    return '\n\n'.join(block(b) for b in blocks)


def toc(blocks):
    return [{'depth': 2, 'url': '#' + slugify(b[1]), 'title': b[1]} for b in blocks if b[0] == 'h2']


def search_docs(lang, blocks, page_doc):
    url = f'/{lang}/{SLUG}'
    pid = f'{lang}:{url}'
    docs = [page_doc]
    n = 0

    def add(kind, content, anchor):
        nonlocal n
        d = {'id': f'{pid}#{n}', 'page_id': pid, 'type': kind, 'tags': [], 'url': url + ('#' + anchor if anchor else ''),
             'content': content, 'locale': lang}
        docs.append(d)
        n += 1

    anchor = None

    def walk(bs):
        nonlocal anchor
        for b in bs:
            if b[0] == 'h2':
                anchor = slugify(b[1])
                add('heading', b[1], anchor)
            elif b[0] == 'p':
                add('text', plain(b[1]), anchor)
            elif b[0] == 'ul':
                for x in b[1]:
                    add('text', plain(x), anchor)
            elif b[0] == 'steps':
                for t, inner in b[1]:
                    anchor = slugify(t)
                    add('heading', t, anchor)
                    walk(inner)
    walk(blocks)
    return docs


# ---------- JSON surgery ----------
def element_end(s, start):
    depth, i, in_str = 0, start, False
    while i < len(s):
        c = s[i]
        if in_str:
            if c == '\\':
                i += 2
                continue
            if c == '"':
                in_str = False
        elif c == '"':
            in_str = True
        elif c in '[{':
            depth += 1
        elif c in ']}':
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    raise ValueError('unbalanced')


def dumps(x):
    return json.dumps(x, ensure_ascii=False, separators=(',', ':'))


def refs(payload):
    """Component refs used for headings, images and the article body in this payload."""
    h = re.search(r'\["\$","\$L(\w+)",null,\{"as":"h[234]"', payload).group(1)
    i = re.search(r'\["\$","\$L(\w+)",null,\{"alt":"[^"]*","src":\{"src"', payload).group(1)
    body = re.search(r'^(\w+):I\[\d+,\[[^\]]*\],"DocsBody"\]', payload, re.M)
    return h, i, body.group(1) if body else None


def rewrite_payload(text, lang, blocks, H, I, B):
    """Replace "toc":[...] and the DocsBody children in one RSC payload string."""
    a = text.index('"toc":[') + len('"toc":')
    text = text[:a] + dumps(toc(blocks)) + text[element_end(text, a):]
    b = text.index('["$","$L' + B + '",null,{"children":')
    c = b + len('["$","$L' + B + '",null,{"children":')
    text = text[:c] + dumps(rsc_body(lang, blocks, H, I)) + text[element_end(text, c):]
    return text


def rewrite_lang(lang):
    blocks = ARTICLE[lang]
    d = f'{ROOT}/{lang}/{SLUG}'

    # index.txt and the __PAGE__ payload
    page_ref = {}
    for name in ['index.txt', PAGE_FILE]:
        p = f'{d}/{name}'
        s = open(p, encoding='utf8').read()
        H, I, B = refs(s)
        page_ref[name] = (H, I, B)
        s = rewrite_payload(s, lang, blocks, H, I, B)
        open(p, 'w', encoding='utf8').write(s)

    # index.html: inline payload, prose and table of contents
    p = f'{d}/index.html'
    s = open(p, encoding='utf8').read()
    H, I, B = page_ref['index.txt']
    pushes = list(re.finditer(r'<script>self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)</script>', s))
    for m in reversed(pushes):
        t = json.loads(m.group(1))
        if '"toc":[' in t and '"$L' + B + '",null,{"children":' in t:
            t = rewrite_payload(t, lang, blocks, H, I, B)
            enc = json.dumps(t, ensure_ascii=False).replace('</', '\\u003c/')
            s = s[:m.start(1)] + enc + s[m.end(1):]

    hm = re.search(r'<h2 id="[^"]*" class="([^"]*)"><a data-card="" href="#[^"]*">[^<]*</a>(<button.*?</button>)</h2>', s)
    template = '<{TAG} id="{ID}" class="' + hm.group(1) + '"><a data-card="" href="#{ID}">{TEXT}</a>' + hm.group(2) + '</{TAG}>'
    start = s.index('<div class="prose flex-1">') + len('<div class="prose flex-1">')
    depth, i = 1, start
    while depth:
        o = s.find('<div', i)
        c = s.find('</div>', i)
        if o != -1 and o < c:
            depth += 1
            i = o + 4
        else:
            depth -= 1
            i = c + 6
    end = i - 6
    s = s[:start] + html_body(lang, blocks, template) + s[end:]

    t0 = s.index('id="nd-toc"')
    first = s.index('<a data-active="false" href="#', t0)
    last_href = s.rindex('<a data-active="false" href="#', t0, s.index('</main>', t0))
    last = s.index('</a>', last_href) + 4
    sample = s[first:s.index('</a>', first) + 4]
    cls = re.search(r'class="([^"]*?)(?: pt-0)?"', sample).group(1)
    svg = re.search(r'(<svg.*?</svg>)', sample).group(1)
    items = toc(blocks)
    anchors = []
    for k, it in enumerate(items):
        extra = ' pt-0' if k == 0 else (' pb-0' if k == len(items) - 1 else '')
        anchors.append('<a data-active="false" href="' + html.escape(it['url']) + '" class="' + cls + extra
                       + '" style="padding-inline-start:20px">' + svg + html.escape(it['title'], quote=False) + '</a>')
    s = s[:first] + ''.join(anchors) + s[last:]
    open(p, 'w', encoding='utf8').write(s)

    # llms
    md_path = f'{ROOT}/llms.mdx/{lang}/{SLUG}.md'
    head = open(md_path, encoding='utf8').read().split('\n')[:2]
    body = markdown(lang, blocks)
    open(md_path, 'w', encoding='utf8').write('\n'.join(head) + '\n\n' + body + '\n')
    full = f'{ROOT}/llms-full.txt'
    f = open(full, encoding='utf8').read()
    url_line = f'URL: {BASE}/{lang}/{SLUG}\n'
    a = f.index(url_line) + len(url_line)
    nxt = re.compile(r'^# .*\nURL: ', re.M).search(f, a)
    b = nxt.start() if nxt else len(f)
    f = f[:a] + '\n' + body + '\n\n' + f[b:]
    open(full, 'w', encoding='utf8').write(f)


def main():
    idx = json.load(open(f'{ROOT}/search-index.json', encoding='utf8'))
    page_docs = {v['page_id']: v for v in idx['docs']['docs'].values() if v.get('type') == 'page'}
    docs = []
    for lang in ['ru', 'uk', 'en']:
        rewrite_lang(lang)
        docs += search_docs(lang, ARTICLE[lang], page_docs[f'{lang}:/{lang}/{SLUG}'])
    json.dump(docs, open('/tmp/broadcast-search-docs.json', 'w', encoding='utf8'), ensure_ascii=False)
    print('search docs', len(docs))


if __name__ == '__main__':
    main()
