// Structural checks shared by every page of the site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const PAGES = [
  'index.html',
  'electricity.html',
  'water-lifecycle.html',
  'communities.html',
  'take-action.html',
  'sources.html',
];

// Set to true once every page exists (Task 5).
const REQUIRE_ALL = true;

const read = (f) => readFileSync(join(root, f), 'utf8');

test('home page exists', () => {
  assert.ok(existsSync(join(root, 'index.html')), 'index.html missing');
});

test('every page exists', { skip: !REQUIRE_ALL }, () => {
  for (const p of PAGES) assert.ok(existsSync(join(root, p)), `${p} missing`);
});

for (const page of PAGES) {
  test(`${page}: shared structure`, { skip: !existsSync(join(root, page)) }, () => {
    const html = read(page);
    assert.match(html, /^<!DOCTYPE html>/i, 'doctype');
    assert.match(html, /<html lang="en">/, 'lang attribute');
    assert.match(html, /<meta name="viewport"/, 'viewport meta');
    assert.ok(html.includes('/_vercel/insights/script.js'), 'analytics script');
    assert.ok(html.includes('window.va = window.va ||'), 'analytics queue snippet');
    assert.ok(html.includes('<link rel="stylesheet" href="style.css">'), 'stylesheet');
    assert.match(html, /<title>[^<]+ — AI's Hidden Footprint<\/title>/, 'title suffix');
    const header = html.match(/<header class="site-header">[\s\S]*?<\/header>/);
    assert.ok(header, 'site header');
    const headerText = header[0].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
    assert.ok(headerText.includes("AI's Hidden Footprint: Data Centers &amp; the Environment"), 'site title in header');

    const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/);
    assert.ok(nav, 'site nav');
    for (const p of PAGES) assert.ok(nav[0].includes(`href="${p}"`), `nav links to ${p}`);
    const current = nav[0].match(/aria-current="page"/g) || [];
    assert.equal(current.length, 1, 'exactly one aria-current in nav');
    assert.match(nav[0], new RegExp(`href="${page}"[^>]*aria-current="page"`), 'current page is marked');

    const footer = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/);
    assert.ok(footer, 'footer');
    assert.ok(footer[0].includes('A class project.'), 'footer text');
    assert.ok(footer[0].includes('href="sources.html"'), 'footer links to sources');

    for (const img of html.match(/<img\b[^>]*>/g) || []) assert.match(img, /\balt="/, `img alt: ${img}`);
    for (const svg of html.match(/<svg\b[^>]*>/g) || []) {
      if (/aria-hidden="true"/.test(svg)) continue; // decorative: icons, edges, keys
      assert.match(svg, /role="img"/, `svg role: ${svg}`);
      assert.match(svg, /aria-label(ledby)?="/, `svg label: ${svg}`);
    }
  });
}

test('every sources.html# link points at an existing source id', { skip: !existsSync(join(root, 'sources.html')) }, () => {
  const sources = read('sources.html');
  for (const p of PAGES.filter((f) => existsSync(join(root, f)))) {
    for (const [, id] of read(p).matchAll(/href="sources\.html#([a-z0-9-]+)"/g)) {
      assert.ok(sources.includes(`id="${id}"`), `${p} links to missing source #${id}`);
    }
  }
});

test('header links show a visible focus ring on the green header', () => {
  const css = read('style.css');
  assert.match(css, /\.site-header a:focus-visible\s*\{[^}]*outline-color:\s*#fff/);
});

test('chart labels are HTML text, not scaled-down SVG text', () => {
  for (const p of ['electricity.html', 'water-lifecycle.html']) {
    assert.ok(!/<text\b/.test(read(p)), `${p} still uses SVG <text>`);
  }
});

test('communities intro asks rather than asserts who bears the burdens', () => {
  const html = read('communities.html');
  assert.ok(!html.includes('spread widely'));
  assert.ok(html.includes('Who receives the benefits of AI, and who bears the burdens of its infrastructure?'));
});

test('no claims added beyond the write-up on Take Action and Sources', () => {
  assert.ok(!read('take-action.html').includes('zoning, land sales'));
  assert.ok(!read('take-action.html').includes('water permits'));
  assert.ok(!read('sources.html').includes('Every claim on this site'));
});

test('tool config is excluded from the deploy', () => {
  const ignore = read('.vercelignore');
  for (const d of ['docs/', 'tests/', '.superpowers/', '.impeccable/']) assert.ok(ignore.includes(d), d);
});
