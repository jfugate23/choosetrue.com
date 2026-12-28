import assert from 'node:assert/strict';

// Run against a local production build or a review deployment. No form is submitted.
const base = process.argv.find((arg) => arg.startsWith('--base='))?.slice(7) || 'http://localhost:3000';
const ovenPaths = ['/manufacturer-service/lainox', '/manufacturer-service/cuppone'];
async function page(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path}: HTTP 200`);
  return response.text();
}
for (const path of ['/', '/services']) {
  const html = await page(path);
  for (const ovenPath of ovenPaths) assert.ok(html.includes(`href="${ovenPath}"`), `${path}: link to ${ovenPath}`);
  assert.ok(html.includes('href="/services/exhaust-fan-repair"'), `${path}: preserve exhaust service path`);
  assert.ok(html.includes('href="/services/electric-pizza-oven-repair"'), `${path}: link to electric pizza oven repair`);
  assert.ok(!html.includes('TCS is not actively marketing for general one-off equipment calls'), `${path}: remove conflicting blanket exclusion`);
}
// Keep the homepage and responsive navigation free of the removed scope filler.
const home = await page('/');
for (const removed of ['A focused service company, by design.', 'Good fit for TCS', 'Outside the current focus', 'Direct Lainox and Cuppone requests welcome.', 'Focused Services', 'Ventilation &amp; Oven Services']) {
  assert.ok(!home.includes(removed), `Homepage/navigation: removed ${removed}`);
}
for (const path of ['/services/cooking-equipment', '/services/hvac', '/services/kitchen-ventilation', '/services/kitchen-air-balancing', '/services/exhaust-fan-repair', '/services/makeup-air-unit-repair', '/services/ventilation-controls', '/services/pollution-control', '/services/kitchen-ventilation-startup-commissioning', '/services/kitchen-hood-performance-testing', ...ovenPaths]) {
  assert.ok(home.split(`href="${path}"`).length >= 3, `Desktop and mobile navigation retain ${path}`);
}
assert.ok(home.includes('Commercial kitchen equipment,'), 'Homepage states the broader service offering');
for (const path of ['/services/cooking-equipment', '/services/hvac']) {
  const html = await page(path);
  assert.ok(!html.includes('TCS keeps this capability available primarily'), `${path}: direct customer requests are not restricted to referrals`);
}
const ventilation = await page('/services/kitchen-ventilation');
assert.match(ventilation, /Choose your ventilation problem/);
assert.ok(ventilation.indexOf('Exhaust fan not working? Fan repair') < ventilation.indexOf('Warning Signs'), 'Fan repair shortcut is in the hero, before symptoms');
const mau = await page('/services/makeup-air-unit-repair');
const maintenanceGuidePath = '/blog/manhattan-commercial-hvac-maintenance-proposal';
const maintenanceGuide = await page(maintenanceGuidePath);
for (const entryPath of ['/services/hvac', '/services/kitchen-ventilation/manhattan-ny', '/blog']) {
  assert.ok((await page(entryPath)).includes(`href="${maintenanceGuidePath}"`), `${entryPath}: discovers HVAC proposal guide`);
}
assert.ok(maintenanceGuide.includes('href="/services/hvac#availability"'), 'Proposal guide routes inquiries to the HVAC form');
const hvac = await page('/services/hvac');
assert.match(hvac, /id="availability"/);
assert.ok(/<input[^>]*name="serviceType"[^>]*value="hvac-repair"/.test(hvac), 'HVAC hidden inquiry category retained');
assert.ok(/<input(?=[^>]*name="business")(?=[^>]*required)[^>]*>/.test(hvac), 'HVAC business qualification retained');
assert.ok(hvac.includes('Commercial kitchens and facilities only.'), 'HVAC commercial scope notice retained');
const guideSchemas = [...maintenanceGuide.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const guideFaq = guideSchemas.find(s => s['@type'] === 'FAQPage');
assert.ok(guideFaq?.mainEntity.length === 2, 'Proposal guide FAQ markup present');
for (const faq of guideFaq.mainEntity) {
  assert.ok(maintenanceGuide.includes(faq.name) && maintenanceGuide.includes(faq.acceptedAnswer.text), 'Proposal guide visible FAQs agree with markup');
}
assert.match(mau, /Makeup air blowing cold or not running\?/);
assert.equal((mau.match(/id="makeup-air-request"/g) || []).length, 1, 'One makeup air inquiry target');
assert.ok(mau.indexOf('id="makeup-air-service-preparation"') < mau.indexOf('id="makeup-air-request"'), 'Preparation precedes the request form');
assert.match(mau, /<input[^>]*name="serviceType"[^>]*value="makeup-air"/);
const structuredData = [...mau.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
const faq = structuredData.find((data) => data['@type'] === 'FAQPage');
assert.ok(faq, 'MAU has FAQ schema');
assert.equal(faq.mainEntity.length, 7, 'MAU has seven matching FAQ entries');
for (const item of faq.mainEntity) {
  assert.ok(mau.includes(item.name), `Visible FAQ question: ${item.name}`);
  assert.ok(mau.includes(item.acceptedAnswer.text), `Visible FAQ answer: ${item.name}`);
}
for (const path of ovenPaths) {
  const html = await page(path);
  assert.match(html, /<input[^>]*name="serviceType"[^>]*value="cooking-repair"/, `${path}: oven inquiry preselection retained`);
  assert.ok(html.includes('authorized service agent for'), `${path}: authorization statement present`);
}
console.log('Service SEO regression checks passed: discovery links, exhaust path, MAU FAQs/schema and preselected forms.');

// Follow-up guidance must reach a qualified cooking inquiry and stay discoverable.
const repairRecordPath = '/blog/commercial-pizza-oven-repair-service-record';
const repairRecord = await page(repairRecordPath);
for (const entry of ['/services/kitchen-ventilation/queens-ny', '/services/cooking-equipment', '/blog']) {
  assert.ok((await page(entry)).includes(`href="${repairRecordPath}"`), `${entry}: discovers repair record guide`);
}
assert.ok(repairRecord.includes('href="/services/cooking-equipment#availability"'), 'Repair record guide routes to cooking inquiry');
const cookingInquiry = await page('/services/cooking-equipment');
assert.equal((cookingInquiry.match(/id="availability"/g) || []).length, 1, 'One cooking inquiry target');
assert.ok(/<input[^>]*name="serviceType"[^>]*value="cooking-repair"/.test(cookingInquiry), 'Cooking category retained');
assert.ok(/<input(?=[^>]*name="business")(?=[^>]*required)[^>]*>/.test(cookingInquiry), 'Cooking business qualification retained');
const recordSchemas = [...repairRecord.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const recordFaq = recordSchemas.find(s => s['@type'] === 'FAQPage');
assert.equal(recordFaq?.mainEntity.length, 2, 'Repair record FAQs present');
for (const item of recordFaq.mainEntity) assert.ok(repairRecord.includes(item.name) && repairRecord.includes(item.acceptedAnswer.text), 'Repair record visible/schema FAQ agreement');
console.log('Pizza oven repair record discovery and qualified inquiry checks passed.');
