import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve, parse } from 'node:path';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}

function htmlLinks(html) {
  const links = [];
  const re = /href="([^"]+)"/gi;
  let m;
  while ((m = re.exec(html)) !== null) links.push(m[1]);
  return links;
}

test('required project files exist', (t) => {
  for (const f of [
    'LICENSE',
    'README.md',
    'package.json',
    'idea.md',
    'docs/01-setup-ollama.md',
    'docs/02-choosing-models.md',
    'docs/03-private-drafting.md',
    'docs/04-data-safety.md',
    'docs/05-faq-troubleshooting.md',
    'site/index.html',
    'site/setup.html',
    'site/models.html',
    'site/drafting.html',
    'site/safety.html',
    'site/faq.html',
    'site/style.css'
  ]) {
    assert.ok(existsSync(join(ROOT, f)), `missing required file: ${f}`);
  }
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE missing exact copyright line');
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing ## Usage section');
  assert.ok(readme.includes('```sh'), 'README missing copy-paste command block');
  assert.ok(readme.includes('ollama run llama3.2'), 'README missing ollama run command');
});

test('README credits Asdale Dynamics, LLC', () => {
  assert.ok(read('README.md').includes('Asdale Dynamics, LLC'),
    'README missing Asdale Dynamics, LLC credit');
});

test('site pages have working local links', (t) => {
  const htmlDir = join(ROOT, 'site');
  const pages = readdirSync(htmlDir).filter(f => f.endsWith('.html'));
  assert.ok(pages.length >= 3, 'site needs 3+ HTML pages');

  const idsByPage = new Map();
  for (const page of pages) {
    const html = readFileSync(join(htmlDir, page), 'utf8');
    const ids = new Set();
    const idRe = /id="([^"]+)"/g;
    let m;
    while ((m = idRe.exec(html)) !== null) ids.add(m[1]);
    idsByPage.set(page, ids);
  }

  for (const page of pages) {
    const html = readFileSync(join(htmlDir, page), 'utf8');
    for (const href of htmlLinks(html)) {
      if (href.startsWith('http://') || href.startsWith('https://')) continue;
      if (href.startsWith('mailto:')) continue;
      const [pathPart, hash] = href.split('#');
      if (pathPart === '' || pathPart === './') {
        // same-page fragment only
        if (hash) assert.ok(idsByPage.get(page).has(hash),
          `${page}: broken fragment #${hash}`);
        continue;
      }
      const target = resolve(dirname(join(htmlDir, page)), pathPart);
      assert.ok(existsSync(target), `${page}: broken link to ${href} (${target})`);
      if (hash) {
        assert.ok(idsByPage.get(page).has(hash) ||
          [...idsByPage.values()].some(ids => ids.has(hash)),
          `${page}: broken fragment #${hash} in ${href}`);
      }
    }
  }
});

test('docs exist and total word count is 3000+', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter(f => f.endsWith('.md'));
  assert.ok(docs.length >= 3, 'need 3+ docs');
  let total = 0;
  for (const doc of docs) {
    const text = read(join('docs', doc));
    total += text.split(/\s+/).filter(w => w.length > 0).length;
  }
  assert.ok(total >= 3000, `docs only have ${total} words, need 3000+`);
});

test('no stubs, TODOs, or placeholder content', () => {
  const files = [
    'README.md', 'LICENSE', 'package.json',
    ...readdirSync(join(ROOT, 'docs')).filter(f => f.endsWith('.md')).map(f => join('docs', f)),
    ...readdirSync(join(ROOT, 'site')).filter(f => f.endsWith('.html')).map(f => join('site', f))
  ];
  const patterns = /TODO|FIXME|PLACEHOLDER|Lorem ipsum|stub|XXX/g;
  for (const f of files) {
    const text = read(f);
    assert.ok(!patterns.test(text), `${f} contains placeholder/stub content`);
  }
});
