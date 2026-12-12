// Rebuilds search-index.json from the documents it stores (docs.docs).
//
// This repo is a static export, so there is no Fumadocs build to re-run. The site's search
// client is a modified Orama bundled in _next/static/chunks/2_ar44d78cdmw.js. This script loads
// that same bundle, takes its tokenizer and radix tree, and re-indexes every stored document,
// so the client reads the index exactly as it would read one made by the original build.
//
// Usage: node scripts/build-search-index.mjs [--docs extra-docs.json] [--drop page_id,page_id]
//   --docs: JSON array of documents to add (fields as in docs.docs: id, page_id, type, content,
//           breadcrumbs, tags, url, locale). Documents with the same page_id replace stored ones.
//   --drop: page_ids whose stored documents are removed.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const indexPath = path.join(root, 'search-index.json');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };

// --- Load the site's own Orama internals from the client bundle ---
let src = fs.readFileSync(path.join(root, '_next/static/chunks/2_ar44d78cdmw.js'), 'utf8');
const hook = 'a.s(["oramaStaticClient"';
if (!src.includes(hook)) throw new Error('search bundle changed: hook not found');
src = src.replace(hook, 'globalThis.__kbOrama={cQ,az,at};' + hook);
globalThis.TURBOPACK = [];
vm.runInThisContext(src);
const [, , factory] = globalThis.TURBOPACK[0];
factory({ i: () => ({ t: (o) => o, n: (a, b) => b }), s: () => {} });
const { cQ: createTokenizer, az: RadixRoot, at: FlatTree } = globalThis.__kbOrama;

const old = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const tokenizer = createTokenizer({ language: old.language || 'multilingual' });

// --- Collect documents in stored order, apply replacements ---
let docs = Object.keys(old.docs.docs).sort((a, b) => a - b).map((k) => old.docs.docs[k]);
const extra = opt('--docs') ? JSON.parse(fs.readFileSync(opt('--docs'), 'utf8')) : [];
const drop = new Set((opt('--drop') || '').split(',').filter(Boolean));
for (const d of extra) drop.add(d.page_id);
const seen = new Set();
docs = docs.filter((d) => !drop.has(d.page_id)).concat(extra).filter((d) => {
  if (seen.has(d.id)) return false; // the stored set had duplicate ids; keep the first
  seen.add(d.id);
  return true;
});

// --- Build index structures (same shape the client loads) ---
const types = old.index.searchablePropertiesWithTypes;
const props = old.index.searchableProperties;
const indexes = {};
for (const p of props) {
  const t = types[p];
  if (t.startsWith('vector')) continue;
  indexes[p] = t.startsWith('enum') ? { type: 'Flat', node: new FlatTree(), isArray: t.endsWith('[]') }
    : { type: 'Radix', node: new RadixRoot(), isArray: t.endsWith('[]') };
}
const frequencies = {}, fieldLengths = {}, avgFieldLength = {};
const sortable = old.sorting.sortableProperties;
const sortRows = Object.fromEntries(sortable.map((p) => [p, []]));
const idList = [];
const stored = {};

docs.forEach((doc, n) => {
  const id = n + 1;
  idList.push(doc.id);
  stored[id] = doc;
  for (const [p, ix] of Object.entries(indexes)) {
    const value = doc[p];
    if (value === undefined || value === null) continue;
    if (ix.type === 'Flat') {
      for (const v of ix.isArray ? value : [value]) ix.node.insert(v, id);
      continue;
    }
    const tokens = (ix.isArray ? value : [value]).flatMap((v) => tokenizer.tokenize(v, undefined, p));
    frequencies[p] ??= {}; fieldLengths[p] ??= {};
    const count = Object.keys(fieldLengths[p]).length + 1;
    avgFieldLength[p] = ((avgFieldLength[p] ?? 0) * (count - 1) + tokens.length) / count;
    fieldLengths[p][id] = tokens.length;
    const f = (frequencies[p][id] = {});
    for (const tok of tokens) {
      if (Object.hasOwn(f, tok)) f[tok] += 1;
      else { f[tok] = 1; ix.node.insert(tok, id); }
    }
  }
  for (const p of sortable) if (typeof doc[p] === 'string') sortRows[p].push([id, doc[p]]);
});

const collator = new Intl.Collator(undefined).compare;
const sorts = {};
for (const p of sortable) {
  const rows = sortRows[p].sort((a, b) => collator(a[1], b[1]));
  sorts[p] = { docs: Object.fromEntries(rows.map(([id], i) => [id, i])), orderedDocs: rows, type: old.sorting.sortablePropertiesWithTypes[p] };
}

const out = {
  ...old,
  internalDocumentIDStore: { internalIdToId: idList },
  index: {
    ...old.index,
    indexes: Object.fromEntries(props.filter((p) => indexes[p]).map((p) => [p, { type: indexes[p].type, node: indexes[p].node.toJSON(), isArray: indexes[p].isArray }])),
    frequencies, tokenOccurrences: {}, avgFieldLength, fieldLengths,
  },
  docs: { docs: stored, count: docs.length },
  sorting: { ...old.sorting, sorts, isSorted: true },
};
fs.writeFileSync(indexPath, JSON.stringify(out));
console.log(`indexed ${docs.length} documents (${extra.length} added or replaced)`);
