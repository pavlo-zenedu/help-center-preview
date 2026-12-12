"""Remove duplicate pages from the static export and send their URLs to the page that replaces them.

Usage: python3 scripts/remove-pages.py
Edits every HTML and RSC payload in place: the sidebar tree, the SSR sidebar, section cards,
pager cards and links. The removed pages become small redirect pages so old links keep working.
Their search documents are dropped separately with build-search-index.mjs --drop.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
from kbtree import page_order  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
BASE = '/help-center-preview'
LANGS = ['ru', 'uk', 'en']
# old slug -> slug of the page that covers the same question
REPLACE = {
    'students/sign-in': 'students/how-to-open-the-course-app',
    'students/access-after-payment': 'students/paid-but-no-access',
    'students/cancel-subscription': 'students/how-to-cancel-subscription',
}
COUNT = {'ru': ('{} статей', 12), 'uk': ('{} статей', 12), 'en': ('{} articles', 12)}


def names(lang):
    """url -> page name from the tree, for pager titles."""
    out = {}
    text = open(f'{ROOT}/{lang}/index.txt', encoding='utf8').read()
    for m in re.finditer(r'\{"\$id":"[^"]*","type":"page","name":"((?:[^"\\]|\\.)*)"[^{}]*?"url":"([^"]+)"', text):
        out[m.group(2)] = json.loads('"' + m.group(1) + '"')
    return out


def element_end(s, start):
    """Index just past the JSON array/object that starts at s[start] (brackets outside strings)."""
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


def cut(s, a, b):
    """Remove s[a:b] together with one neighbouring comma."""
    if s[b:b + 1] == ',':
        return s[:a] + s[b + 1:]
    if a > 0 and s[a - 1] == ',':
        return s[:a - 1] + s[b:]
    return s[:a] + s[b:]


def remove_rsc(text, lang, old, escaped):
    q = '\\"' if escaped else '"'
    unesc = (lambda x: x.replace('\\"', '"').replace('\\\\', '\\')) if escaped else (lambda x: x)
    # tree entries: {"$id":"(fallback:)ru:students/sign-in.mdx",...}
    pat = re.compile(r'\{' + re.escape(q) + r'\$id' + re.escape(q) + ':' + re.escape(q)
                     + r'(?:fallback:)?' + lang + ':' + re.escape(old) + r'\.mdx' + re.escape(q) + r'[^{}]*\}')
    while True:
        m = pat.search(text)
        if not m:
            break
        text = cut(text, m.start(), m.end())
    # section cards: ["$","$L4a","/ru/students/sign-in",{...}]
    pat = re.compile(r'\[' + re.escape(q) + r'\$' + re.escape(q) + ',' + re.escape(q) + r'\$L\w+'
                     + re.escape(q) + ',' + re.escape(q) + '/' + lang + '/' + re.escape(old) + re.escape(q) + ',')
    while True:
        m = pat.search(text)
        if not m:
            break
        if escaped:
            # inside a JS string: brackets are unescaped, quotes are \" so string tracking must skip them
            end = element_end_escaped(text, m.start())
        else:
            end = element_end(text, m.start())
        unesc(text[m.start():end])
        text = cut(text, m.start(), end)
    return text


def element_end_escaped(s, start):
    depth, i, in_str = 0, start, False
    while i < len(s):
        if s.startswith('\\\\', i):
            i += 2
            continue
        if s.startswith('\\"', i):
            in_str = not in_str
            i += 2
            continue
        c = s[i]
        if not in_str:
            if c in '[{':
                depth += 1
            elif c in ']}':
                depth -= 1
                if depth == 0:
                    return i + 1
        i += 1
    raise ValueError('unbalanced')


def neighbour(order, url, step, removed):
    i = order.index(url) + step
    while 0 <= i < len(order) and order[i] in removed:
        i += step
    return order[i] if 0 <= i < len(order) else None


def process_lang(lang):
    order = page_order(lang, ROOT)
    title = names(lang)
    removed = {f'/{lang}/{o}' for o in REPLACE}
    files = []
    for d, _, fs in os.walk(f'{ROOT}/{lang}'):
        files += [os.path.join(d, f) for f in fs if f.endswith(('.html', '.txt'))]
    files += [f'{ROOT}/{f}' for f in os.listdir(ROOT) if f.endswith(('.html', '.txt')) and os.path.isfile(f'{ROOT}/{f}')]
    changed = 0
    for path in files:
        if any(f'/{lang}/{o}/' in path.replace(ROOT, '') + '/' for o in REPLACE):
            continue  # the removed pages themselves are rewritten below
        s0 = s = open(path, encoding='utf8').read()
        for old, new in REPLACE.items():
            if old not in s:
                continue
            s = remove_rsc(s, lang, old, escaped=False)
            s = remove_rsc(s, lang, old, escaped=True)
            # SSR sidebar link
            s = re.sub(r'<a data-active="false" class="relative flex w-full[^"]*" href="' + re.escape(f'{BASE}/{lang}/{old}/') + r'">[^<]*</a>', '', s)
            # SSR section card
            s = re.sub(r'<a href="' + re.escape(f'{BASE}/{lang}/{old}/') + r'"><span class="kb-collection-copy">.*?</a>', '', s, flags=re.S)
            # SSR pager cards
            def pager(m):
                url = f'/{lang}/{old}'
                n = neighbour(order, url, -1 if m.group(1) == 'prev' else 1, removed)
                if n is None:
                    return ''
                body = re.sub(r'<span class="kb-pager-title">[^<]*</span>', f'<span class="kb-pager-title">{title.get(n, "")}</span>', m.group(2))
                return f'<a data-dir="{m.group(1)}" class="kb-pager-card" href="{BASE}{n}/">{body}</a>'
            s = re.sub(r'<a data-dir="(prev|next)" class="kb-pager-card" href="' + re.escape(f'{BASE}/{lang}/{old}/') + r'">(.*?)</a>', pager, s, flags=re.S)
            # any other link goes to the replacing page
            s = s.replace(f'{BASE}/{lang}/{old}/', f'{BASE}/{lang}/{new}/')
            s = s.replace(f'"/{lang}/{old}/"', f'"/{lang}/{new}/"').replace(f'\\"/{lang}/{old}/\\"', f'\\"/{lang}/{new}/\\"')
            s = s.replace(f'"/{lang}/{old}"', f'"/{lang}/{new}"').replace(f'\\"/{lang}/{old}\\"', f'\\"/{lang}/{new}\\"')
        fmt, n = COUNT[lang]
        if path.endswith(f'/{lang}/students/index.html') or path.endswith(f'/{lang}/students/index.txt') or '/students/__next' in path:
            s = s.replace(fmt.format(n), fmt.format(n - len(REPLACE)))
        if s != s0:
            open(path, 'w', encoding='utf8').write(s)
            changed += 1
    # removed pages become redirects
    for old, new in REPLACE.items():
        d = f'{ROOT}/{lang}/{old}'
        for f in os.listdir(d):
            os.remove(os.path.join(d, f))
        target = f'{BASE}/{lang}/{new}/'
        open(f'{d}/index.html', 'w', encoding='utf8').write(
            f'<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8"/>'
            f'<meta http-equiv="refresh" content="0; url={target}"/><link rel="canonical" href="{target}"/>'
            f'<meta name="robots" content="noindex"/><title>{title.get("/" + lang + "/" + new, "")}</title>'
            f'<script>location.replace("{target}"+location.hash)</script></head>'
            f'<body><a href="{target}">{title.get("/" + lang + "/" + new, target)}</a></body></html>\n')
        md = f'{ROOT}/llms.mdx/{lang}/{old}.md'
        if os.path.exists(md):
            os.remove(md)
    print(lang, 'files changed:', changed)


def fix_llms():
    for f in ['llms.txt', 'llms-full.txt']:
        p = f'{ROOT}/{f}'
        s = open(p, encoding='utf8').read()
        for lang in LANGS:
            for old, new in REPLACE.items():
                # drop the old page's own entry/section, then repoint links
                s = re.sub(r'^[ \t]*- \[[^\]]*\]\(' + re.escape(f'{BASE}/llms.mdx/{lang}/{old}.md') + r'\).*\n', '', s, flags=re.M)
                s = re.sub(r'(?ms)^# [^\n]*\nURL: ' + re.escape(f'{BASE}/{lang}/{old}') + r'\n.*?(?=^# |\Z)', '', s)
                s = s.replace(f'/{lang}/{old}/', f'/{lang}/{new}/').replace(f'/{lang}/{old})', f'/{lang}/{new})')
        open(p, 'w', encoding='utf8').write(s)
    for d, _, fs in os.walk(f'{ROOT}/llms.mdx'):
        for f in fs:
            p = os.path.join(d, f)
            s0 = s = open(p, encoding='utf8').read()
            for lang in LANGS:
                for old, new in REPLACE.items():
                    s = s.replace(f'(/{lang}/{old}/)', f'(/{lang}/{new}/)').replace(f'(/{lang}/{old})', f'(/{lang}/{new})')
            if s != s0:
                open(p, 'w', encoding='utf8').write(s)


if __name__ == '__main__':
    for lang in LANGS:
        process_lang(lang)
    fix_llms()
