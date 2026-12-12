"""Helpers for the page tree that the static export embeds in every RSC payload."""
import json


def page_order(lang, root='.'):
    """Flattened page order (urls without the base path) as the sidebar and pager use it."""
    best = None
    for line in open(f'{root}/{lang}/index.txt', encoding='utf8'):
        _, _, v = line.partition(':')
        try:
            j = json.loads(v)
        except Exception:
            continue
        stack = [j]
        while stack:
            x = stack.pop()
            if isinstance(x, dict):
                if x.get('type') == 'root' and x.get('$id') == f'{lang}:root':
                    best = x
                stack.extend(x.values())
            elif isinstance(x, list):
                stack.extend(x)
    order = []

    def walk(n):
        if n.get('type') == 'folder':
            if isinstance(n.get('index'), dict):
                order.append(n['index']['url'])
            for c in n.get('children', []):
                walk(c)
        elif n.get('type') == 'page':
            order.append(n['url'])
    for c in best['children']:
        walk(c)
    return order
