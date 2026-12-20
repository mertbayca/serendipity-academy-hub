// Run after npm run build. Supply an origin to compare the actual HTTP responses.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = process.argv[2] && new URL(process.argv[2]).origin;
const canonical = 'https://www.innovators-serendipity.com';
const read = name => readFileSync('dist/' + name, 'utf8');
const response = async (path, status) => {
  const result = await fetch(root + path, {redirect: 'manual', signal: AbortSignal.timeout(15000)});
  assert.equal(result.status, status, path + ' returned ' + result.status);
  return result;
};
const sitemap = read('sitemap.xml');
if (root) assert.equal((await (await response('/sitemap.xml', 200)).text()).trim(), sitemap.trim());
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const paths = new Set(locations.map(url => new URL(url).pathname));
assert.equal(paths.size, locations.length);
const html = new Map();
for (const file of ['index.html', ...readdirSync('dist/isa-pages').map(name => 'isa-pages/' + name)]) {
  const content = read(file);
  const path = content.match(/data-route="([^"]+)"/)[1];
  html.set(path, content);
}
const titles = new Set();
const descriptions = new Set();
for (const [path, content] of html) {
  if (root) {
    const remote = await (await response(path, 200)).text();
    assert.ok(remote.replaceAll('\r\n','\n').trim() === content.trim(), 'Unexpected HTML at ' + path);
  }
  const links = [...content.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]);
  if (content.includes('content="noindex')) {
    assert(!paths.has(path) && !links.length, path);
    continue;
  }
  assert.deepEqual(links, [canonical + path], path);
  assert(locations.includes(canonical + path), path);
  assert.equal((content.match(/<h1[ >]/g) || []).length, 1, path);
  assert(!content.includes('thrivecart.com/'), 'Static checkout URL on ' + path);
  const title = content.match(/<title[^>]*>(.*?)<\/title>/)[1];
  const description = content.match(/name="description" content="([^"]+)"/)[1];
  assert(!titles.has(title) && !descriptions.has(description), 'Duplicate metadata at ' + path);
  titles.add(title);
  descriptions.add(description);
  for (const [, lang, url] of content.matchAll(/hreflang="(en|de)" href="([^"]+)"/g)) {
    const other = html.get(new URL(url).pathname);
    assert(other.includes('<html lang="' + lang + '">') && other.includes('rel="alternate" hreflang="' + lang + '" href="' + url + '"'), url);
    assert(other.includes('href="' + canonical + path + '"'), path);
  }
  for (const [, data] of content.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) JSON.parse(data);
}
assert.equal(titles.size, paths.size);
for (const path of ['/ai-course/de', '/ethics-course/de', '/creating-innovation-momentum', '/creating-innovation-momentum/de']) assert(paths.has(path));
const aliases = [...read('.htaccess').matchAll(/^RewriteRule \^([\w/-]+)\/\?\$ (\/[\w/-]+) /gm)];
assert(aliases.length >= 3);
for (const [, from, to] of aliases) {
  assert(!paths.has('/' + from) && html.has(to), from);
  if (root) {
    const res = await response('/' + from + '?utm_source=isa-check', 301);
    const location = new URL(res.headers.get('location'), root);
    assert.equal(location.href, root + to + '?utm_source=isa-check');
  }
}
if (root) assert((await (await response('/isa-check-missing-page', 404)).text()).includes('noindex'));
console.log('PASS', root || 'dist', paths.size, 'canonical pages,', aliases.length, 'aliases, valid metadata and structured data');
