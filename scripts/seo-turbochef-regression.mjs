import assert from 'node:assert/strict';

const origin = process.argv[2] || 'http://localhost:3000';
const path = '/services/turbochef-oven-repair';
async function page(route) {
  const response = await fetch(new URL(route, origin), { redirect: 'manual' });
  assert.equal(response.status, 200, route);
  return response.text();
}

const html = await page(path);
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.ok(html.includes('href="https://choosetrue.com' + path + '"'));
assert.ok(!/<meta[^>]*noindex/i.test(html));
assert.ok(html.includes('href="tel:+16469429394"'));
assert.ok(html.includes('href="#request-service"'));
assert.equal((html.match(/id="request-service"/g) || []).length, 1);
assert.match(html, /<input(?=[^>]*name="manufacturer")(?=[^>]*value="TurboChef")[^>]*>/);
assert.match(html, /<input(?=[^>]*name="serviceType")(?=[^>]*value="cooking-repair")[^>]*>/);
assert.ok(html.includes('Chelsea Market'));
for (const route of ['/services', '/services/cooking-equipment']) {
  assert.ok((await page(route)).includes('href="' + path + '"'), route);
}
assert.equal((await page('/sitemap.xml')).split('<loc>https://choosetrue.com' + path + '</loc>').length, 2);
console.log('TurboChef service links, search metadata and inquiry checks passed.');
