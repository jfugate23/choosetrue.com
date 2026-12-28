import assert from 'node:assert/strict';

// Brooklyn electric pizza oven page and its links. Run against a local
// production build or a review deployment. No form is submitted.
const base = process.argv.find((arg) => arg.startsWith('--base='))?.slice(7) || 'http://localhost:3000';
const brooklyn = '/services/electric-pizza-oven-repair/brooklyn-ny';
const regional = '/services/electric-pizza-oven-repair';
const report = '/blog/cuppone-pizzaform-and-donatello-repairs-queens-brooklyn';

async function page(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path}: HTTP 200`);
  // React separates static and dynamic text with empty comments.
  return (await response.text()).replaceAll('<!-- -->', '');
}
const count = (html, needle) => html.split(needle).length - 1;

const html = await page(brooklyn);
assert.ok(html.includes(`<link rel="canonical" href="https://choosetrue.com${brooklyn}"`), 'Brooklyn: self-canonical');
assert.ok(/<title>Commercial Electric Pizza Oven Repair in Brooklyn, NY \| TCS<\/title>/.test(html), 'Brooklyn: title');
assert.equal(count(html, '<h1'), 1, 'Brooklyn: one H1');
assert.ok(html.includes('Commercial electric pizza oven repair in Brooklyn, NY</h1>'), 'Brooklyn: H1 text');
assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html), 'Brooklyn: indexable');
assert.ok(html.includes('href="tel:+16469429394"'), 'Brooklyn: tel link');
assert.ok(html.includes('href="#request-service"') && html.includes('id="request-service"'), 'Brooklyn: request anchor resolves');
assert.ok(html.includes('Request Oven Service'), 'Brooklyn: oven request label');
assert.ok(html.includes(`href="${report}"`), 'Brooklyn: links the field report');
assert.ok(html.includes('cuppone-donatello-heat-damaged-wire'), 'Brooklyn: job photo present');
assert.ok(html.includes('name="serviceType"') && html.includes('value="cooking-repair"'), 'Brooklyn: form carries the cooking service category');
assert.ok(html.includes('mailto:service@choosetrue.com'), 'Brooklyn: photo email instruction');
assert.ok(!html.includes('type="file"'), 'Brooklyn: no upload field implied');
assert.equal(count(html, '"@type":"FAQPage"'), 1, 'Brooklyn: one FAQPage block');
assert.equal(count(html, '"@type":"Service"'), 1, 'Brooklyn: one Service block');
assert.equal(count(html, '"@type":"BreadcrumbList"'), 1, 'Brooklyn: one BreadcrumbList block');
// Visible questions and schema questions must agree.
const faq = JSON.parse(html.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema.org","@type":"FAQPage".*?)<\/script>/)[1]);
for (const item of faq.mainEntity) assert.ok(html.includes(`>${item.name}</h3>`), `Brooklyn: visible question "${item.name}"`);
// No prices, no guarantees, no "near me" filler, no factory-authorization claim for PizzaMaster.
for (const banned of ['$', 'near me', 'guarantee', 'PizzaMaster authorized', 'factory']) {
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  assert.ok(!visible.toLowerCase().includes(banned.toLowerCase()), `Brooklyn: no "${banned}" in visible text`);
}

const locations = await page('/locations');
assert.ok(locations.includes(`href="${brooklyn}"`) && locations.includes(`href="${regional}"`), 'Service areas: oven links');
for (const slug of ['manhattan-ny', 'brooklyn-ny', 'queens-ny', 'bronx-ny', 'staten-island-ny']) {
  assert.ok(locations.includes(`href="/services/kitchen-ventilation/${slug}"`), `Service areas: ventilation link kept for ${slug}`);
}

const ventilation = await page('/services/kitchen-ventilation/brooklyn-ny');
assert.ok(ventilation.includes(`href="${brooklyn}"`), 'Brooklyn ventilation: oven link');
assert.ok(ventilation.includes('Kitchen hood airflow and exhaust fan repair in Brooklyn.</h1>'), 'Brooklyn ventilation: H1 unchanged');
assert.ok(ventilation.includes('<link rel="canonical" href="https://choosetrue.com/services/kitchen-ventilation/brooklyn-ny"'), 'Brooklyn ventilation: canonical unchanged');

for (const path of [regional, '/manufacturer-service/cuppone', report]) {
  assert.ok((await page(path)).includes(`href="${brooklyn}"`), `${path}: links the Brooklyn oven page`);
}
for (const path of [regional, '/manufacturer-service/cuppone', '/manufacturer-service/pizzamaster']) {
  assert.ok((await page(path)).includes('mailto:service@choosetrue.com'), `${path}: photo email instruction`);
}

const sitemap = await page('/sitemap.xml');
assert.ok(sitemap.includes(`<loc>https://choosetrue.com${brooklyn}</loc>`), 'Sitemap: Brooklyn oven page listed');
const robots = await page('/robots.txt');
assert.ok(!/Disallow:\s*\/services/.test(robots), 'Robots: services not blocked');

console.log('Brooklyn oven checks passed: metadata, canonical, links, photo instruction, schema, sitemap and robots.');
