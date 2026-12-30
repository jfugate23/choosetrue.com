import assert from 'node:assert/strict';

const origin = process.argv[2] || 'http://localhost:3000';
const path = '/services/high-speed-oven-repair';
const turboChefPath = '/services/turbochef-oven-repair';
async function page(route) {
  const response = await fetch(new URL(route, origin), { redirect: 'manual' });
  assert.equal(response.status, 200, route);
  return response.text();
}

const html = await page(path);
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.ok(html.includes('High-speed oven repair in NYC and New Jersey'));
assert.ok(html.includes('href="https://choosetrue.com' + path + '"'));
assert.ok(!/<meta[^>]*noindex/i.test(html));
assert.ok(html.includes('href="tel:+16469429394"'));
assert.ok(html.includes('href="#request-service"'));
assert.equal((html.match(/id="request-service"/g) || []).length, 1);
assert.match(html, /<input(?=[^>]*name="serviceType")(?=[^>]*value="cooking-repair")[^>]*>/);
// The brands are named in plain text, with no claim of authorization.
assert.ok(html.includes('We repair TurboChef and Merrychef high-speed ovens'));
assert.ok(html.includes('independent repair company'));
assert.ok(!/authorized|certified|factory[- ]trained|official/i.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<(header|footer)[\s\S]*?<\/\1>/g, '')));
// The Chelsea Market job lives on the TurboChef page. This page links to it.
assert.ok(html.includes('href="' + turboChefPath + '"'));
for (const route of ['/services', '/services/cooking-equipment']) {
  assert.ok((await page(route)).includes('href="' + path + '"'), route);
}
assert.equal((await page('/sitemap.xml')).split('<loc>https://choosetrue.com' + path + '</loc>').length, 2);
console.log('High-speed oven service links, search metadata and inquiry checks passed.');
