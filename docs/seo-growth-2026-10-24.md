# Organic growth foundation: NYC and New Jersey

Joe approved building organic demand for current and future TCS services on October 24, 2026. Paid advertising remains focused on currently preferred work. Repair inquiries for all four reviewed service categories are welcome. Joe confirmed that refrigeration, walk-in, and ice machine calls will be considered individually. Confirm scope and scheduling before dispatch; do not publish a blanket refusal or a future-only booking message.

## Starting point

Use the Search Console date-level report for the 90-day baseline. These are website search metrics, not Google Maps visibility, phone calls, or booked jobs. Query and page reports can have different totals and should not be substituted for property totals. Keep account performance figures in the business reporting system rather than public source documentation.

The live cooking, HVAC, refrigeration, and beverage pages were marked noindex. The sitemap contained 54 URLs. Older Oklahoma URLs were already redirected; historical Search Console impressions do not prove those old pages remain live.

## First release

Reviewed, indexable service/resource hubs:

- `/services/cooking-equipment`: direct commercial cooking requests, model-specific qualification, Lainox and Cuppone links, visible FAQs and matching schema.
- `/services/hvac`: commercial HVAC troubleshooting and maintenance, restaurant comfort/ventilation relationships, access and scope qualification.
- `/services/refrigeration`: commercial refrigeration and walk-in repair inquiries, with equipment information and individual job review.
- `/services/ice-machines`: commercial ice machine repair inquiries, model-specific preparation, and individual job review.

Supporting guides:

- `/blog/commercial-oven-not-heating-evenly`: new operator checklist.
- `/blog/restaurant-hvac-or-makeup-air-problem`: new HVAC/ventilation intake guide.
- `/blog/walk-in-cooler-not-cooling-troubleshooting-guide`: reviewed replacement of the legacy article, preserving its URL and publication date.
- `/blog/commercial-ice-machine-not-making-ice`: reviewed replacement of the legacy article, preserving its URL and publication date.

The two revised legacy articles no longer contain unsupported repair prices, failure percentages, or blanket booking claims. Reviewed guides receive a separate updated date.

Discovery and intake:

- All eight pages enter the sitemap; category pages and the guide index link them together.
- Existing ventilation pages, manufacturer pages, and consolidated location routes are preserved.
- Cooking and HVAC forms select an appropriate category rather than a ventilation-only default.
- Refrigeration and ice machine forms use normal repair categories and allow the caller to describe current urgency. Scope and schedule are confirmed individually.
- Navigation, mobile buttons, and article links invite service requests.
- The API validates all four repair categories and the stated urgency.
- All four categories use standard service-lead tracking, with a distinct service value for cooking, HVAC, refrigeration, and ice machines.
- Existing beverage, espresso, PM, and unreviewed legacy pages remain outside this release's indexable set. They need a separate content and availability review before promotion.

## Next 90 days

### First two weeks after release

- Verify the production sitemap, canonical URLs, page content, robots directives, form defaults, and inquiry categorization.
- Submit the updated sitemap in Search Console and use URL Inspection for the four hubs and four guides where account access permits. Publishing and a valid sitemap do not guarantee indexing or rank.
- Check the Search Console Page Indexing report after Google recrawls. Use the actual live URL test to investigate exclusions.
- Establish separate reporting for paid leads, organic leads, service categories, and booked work.

### Weeks 3–6

- Improve the existing Manhattan, Brooklyn, Elizabeth/Union County, Newark, and Jersey City coverage information using actual jobs and access considerations. Review overlapping search intent before adding location routes.
- Expand Lainox and Cuppone model/symptom content using real supportable experience, without claiming unverified authorization.
- Collect job photos, manufacturer/model information, the original complaint, measured findings, work performed, and verified outcome with permission to use them. Anonymize customers when needed.
- Publish two substantial page improvements and two useful articles/job writeups per month, adjusting pace to available field evidence.

### Weeks 7–12

- Choose the next equipment pages from actual Search Console queries and inquiry quality. Possible topics include rooftop-unit maintenance preparation, combi-oven operating faults, and walk-in freezer versus cooler service planning.
- Review beverage, espresso, and preventive-maintenance content individually before making it indexable.
- Update genuine manufacturer/dealer listings and business citations; request honest reviews from customers. Keep the Business Profile aligned with services currently offered.
- Expand geographical coverage only when operational reach and useful local content justify it. Avoid mass-produced city/service combinations and invented offices.

## Monthly review

Track non-brand search impressions and clicks by service and landing page, inquiry category, qualified organic calls/forms, booked jobs, revenue or contribution margin, and inquiries declined because of capacity or scope. A phone-link click is not a completed call. An inquiry is not a confirmed dispatch or booked job.

Use declined inquiries to identify hiring and training opportunities. Reduce paid spend by category only after organic search consistently supplies suitable profitable jobs, and compare total booked work after any budget change. No ranking, traffic, or advertising savings are guaranteed.

## Verification commands

```sh
npm run build
npm run start
npm run seo:audit -- --base=http://localhost:3000
```

The audit now also fails if any of the eight reviewed growth pages disappear from the sitemap or the sitemap contains duplicate URLs. Production checks must be repeated after deployment; local build success alone does not establish a live release.

### Completed local verification of the revised release

- Production build, lint/type validation, and whitespace checks passed.
- All 62 sitemap URLs passed with zero errors and zero warnings.
- The eight reviewed pages passed browser checks at 390px and 1440px widths with no horizontal overflow or browser exceptions.
- Four simulated browser form submissions preserved the correct service category and source page. All four repair categories use the standard service-lead event.
- API validation covers accepted repair categories and urgency values, plus rejection of unknown categories. Email delivery credentials were absent in the test server; no email was sent.
- All 26 internal link targets discovered on the reviewed hubs returned HTTP 200 after redirects.
- Desktop and mobile screenshots were inspected, including service-request navigation and the mobile button.


## Additive oven and kitchen maintenance expansion

- Added `/services/commercial-kitchen-maintenance` as an indexable landing page focused on Manhattan, Brooklyn, and Queens. The existing `/services/preventive-maintenance` page and all other service pages remain intact.
- Added convection-oven fan and heating problem guidance, planned oven maintenance copy, and two FAQs to the existing cooking-equipment page. Existing copy and project photos retained.
- Added maintenance links from the services hub and cooking page, with a link to the owner-confirmed Upper West Side Garland project from the new maintenance page.
- Added a kitchen-maintenance inquiry category to the shared form and endpoint validation. No changes to email recipients or delivery behavior.
- Maintenance frequency and tasks are agreed by equipment and site. No invented prices, service intervals, customer results, authorizations, or new job claims.


## Three-borough priority and weekly review: October 26, 2026

Manhattan, Brooklyn, and Queens receive the bulk of organic content work. New Jersey and other existing coverage remain secondary and are preserved. Rotate substantive work across these three boroughs; avoid interchangeable city/service pages. Aim for two existing-page upgrades and two useful guides or permission-appropriate job writeups per month, adapting to actual evidence. Preserve existing content and add useful coverage, as requested by the owner.

### Current assessment

- Current main includes merged PRs #14–17: reviewed service hubs/guides, the Queens JFK feature, Manhattan Garland feature, and the commercial kitchen maintenance landing page. Existing site has 63 sitemap URLs.
- Manhattan, Brooklyn, and Queens ventilation pages retain self canonicals and ventilation intent. The existing Manhattan Garland link reaches cooking-equipment content; Queens reaches the Gaylord project. The shared borough body previously had no consistent links to all four equipment hubs. Navigation alone is not a substitute for explaining which service fits the complaint.
- No open PR competed with this work at the time of preparation. This is the first documented weekly growth run; earlier implementation evidence is recorded in the merged PRs and this document. Private Search Console query/page comparisons informed selection but their figures are deliberately excluded from this public repository.

### Prepared change, pending review

- Upgrade the existing Brooklyn ventilation page with a complaint-led fan/airflow/controls guide, a practical equipment and building-access handoff checklist, and three visible FAQs with matching FAQ schema.
- Add contextual links to cooking, HVAC, refrigeration/walk-ins, ice machines, and preventive maintenance. All repair inquiries remain welcome, subject to individual scope and scheduling review.
- Preserve the ventilation title, canonical, primary content, form, tracking, and every existing service path. Do not claim a new Brooklyn job or publish customer details. Retain Manhattan Garland and Queens JFK photos and copy.
- Only Brooklyn receives the added section and updated sitemap modification date. No new routes or sitemap URLs are introduced.
- Technical context checked against Accurex's manufacturer documents: [Kitchen Hoods IOM](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/470399_canopyhoods_iom.pdf?sfvrsn=2843f8fd_113) and [Kitchen Controls IOM](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/kitchen-controls.pdf?sfvrsn=1708a836_20). The page describes observations to share, not equipment settings to change. No universal airflow targets, factory authorizations, or repair outcomes are asserted.

### Next work and measurement

1. Review this draft; if approved, merge and verify production separately. A draft branch or successful build is not a published change.
2. Next prioritize Queens: add a useful commissioning-to-maintenance handoff guide linked naturally to the confirmed JFK work, without inventing test readings or airport endorsement. Then rotate to Manhattan.
3. Add contextual equipment-hub routing to Manhattan and Queens when their next substantive upgrades are prepared, preserving ventilation search intent.
4. Continue comparing finalized 28-day Search Console periods with a reporting lag. Review both query and landing-page reports; borough words indicate content relevance, not searcher location. A missing page row is not proof of exclusion from Google's index. Confirm indexing through URL Inspection when access permits.
5. Keep organic inquiry quality and booked work separate from impressions, search clicks, and phone-link events. No booked-job evidence was available for this review.

### Validation

- Production build/type checks, full local sitemap audit, and existing service regression checks are required for the draft.
- Check all three borough pages at desktop/mobile widths; verify the Brooklyn inquiry form with a mocked submission, all new internal destinations, FAQ/schema agreement, and unchanged project features.
- Check the current public sitemap and three borough pages independently. This run prepares a draft PR only; do not merge, publish, or claim Google indexing from these checks.


Completed draft validation on October 26:

- `npm run build` passed, including TypeScript and lint validation.
- All 63 sitemap URLs passed the local production audit with zero errors or warnings; the current public sitemap independently passed the same check.
- Existing service regressions passed. New `node scripts/seo-borough-regression.mjs --base=http://localhost:3000` checks borough canonicals/ventilation intent, contextual service links, FAQ/schema agreement, and retention of the Manhattan/Queens project features.
- Browser checks passed on all three borough pages at 390px and 1440px. The Brooklyn anchor, linked service destinations, and two mocked commercial inquiries retained the source page and exhaust-fan service category. Existing Manhattan and Queens project images loaded. No horizontal overflow or browser exceptions were observed. No real lead email was sent.
- Public borough pages returned HTTP 200 and self canonicals without noindex directives. Current production does not contain this draft's Brooklyn guide; production publication and Google indexing remain unverified for the proposed additions.


## November 2, 2026: Queens commissioning-to-maintenance guide (draft)

- PR #18 was approved, merged October 26, and verified live after the prior run. Its Brooklyn guide remains intact. PRs #9–18 merged during October, including the reviewed service hubs/four guides, Queens JFK and Manhattan Garland features, maintenance landing page, and Brooklyn upgrade. Current baseline is 63 sitemap URLs. No open competing PR was found before this draft.
- Manhattan, Brooklyn, and Queens remain the primary content markets, with existing NJ coverage preserved. November rotation starts with this useful guide and Queens contextual links; next prioritize a substantive Manhattan upgrade, then another evidence-based guide and borough upgrade. Publishing volume remains subordinate to useful evidence.
- Added one operator handoff guide at `/blog/kitchen-ventilation-commissioning-maintenance-handoff`. It helps organize equipment records, actual test reports, open items, operator instructions, and ongoing maintenance responsibility.
- Added a contextual guide link and equipment-service routing only on the existing Queens ventilation page. Cooking, HVAC, refrigeration/walk-in, and ice machine inquiries all remain welcome subject to individual review. Existing titles, canonicals, qualified forms, tracking, and project photos are retained. No duplicate city/service pages are created.
- The JFK assignment is used only as owner-confirmed evidence of completed startup and commissioning. No project-specific readings, approvals, delivered reports, airport endorsement, or service agreement is inferred.
- Primary sources checked November 2: [Accurex startup program](https://www.accurex.com/sales-service/service/aftermarket-startup-program), [Accurex manuals](https://www.accurex.com/resources/manuals), and [Gaylord resources](https://www.gaylordventilation.com/resource-center). The article links these sources and keeps maintenance requirements model-specific.
- Fresh Search Console reports were blocked by a property-permissions error. Do not substitute cached partial reports or historical metrics for a current comparison; private performance figures remain outside this repository. Restore access before evaluating changes in visibility. Page indexability and sitemap validity do not establish Google indexing.
- This run prepares a tested draft only. Production baseline checks are separate from draft checks; no merge or publication is authorized by the recurring task. Review the PR before deployment.

Validation completed for the November 2 draft:

- Production build, TypeScript/lint validation, and whitespace checks passed.
- Local sitemap audit passed 64 URLs with zero errors or warnings. Existing service and three-borough regression checks passed. The public baseline independently passed 63 sitemap URLs and all borough checks.
- Browser checks at 390px and 1440px verified the new article, Queens guide and equipment links, article/index discovery, self canonical, indexability, three visible/schema FAQs, internal destinations, and absence of horizontal overflow or browser exceptions. Existing Manhattan/Queens images loaded; two mocked Brooklyn inquiries preserved the existing commercial qualification, service category, and page attribution. No real lead email was sent. Desktop/mobile screenshots were inspected.
- No publication or Google indexing of this draft is claimed. Fresh search trends and October visibility totals remain unavailable because the connected Search Console property returned insufficient-permission errors.


## November 9, 2026: Manhattan rooftop fan service preparation (draft)

- PR #19 merged November 4 and its Queens handoff guide and service links were verified live. PR #20 merged November 6 and its direct-call CTA and tracking changes are included in this draft's base. No competing open PR was found.
- Manhattan, Brooklyn, and Queens remain the primary content markets. Existing New Jersey coverage remains secondary. Brooklyn and Queens already have contextual links to all four equipment hubs. Manhattan had the Garland project link to cooking service and lacked comparable in-page routing for the other equipment categories.
- Add a Manhattan-only section to the existing ventilation page. It distinguishes a stopped or noisy fan from a hood capture complaint and helps operators share symptoms, available equipment records, roof access, and shutdown windows before service or replacement. Link the existing commercial intake and four equipment hubs without changing form fields or tracking.
- The existing Upper West Side Garland photos and approved outcome remain the field evidence on this page. The new section is service preparation guidance without a new customer claim or job outcome. Refrigeration, walk-in, and ice-machine repair inquiries remain welcome for individual scope and schedule review.
- Technical context checked November 9 against the [Accurex Kitchen Hoods IOM](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/470399_canopyhoods_iom.pdf) and [Accurex guide to kitchen capture and comfort](https://www.accurex.com/blog/articles/overcoming-uncomfortable-kitchen-environments). The draft asks operators for observations and available records. It does not prescribe settings or equipment selection.
- Retain the existing ventilation title, H1, canonical, photos, and service paths. Update Manhattan's sitemap modification date. The sitemap remains at 64 URLs.
- Search Console access returned for finalized date, page, and query reports. Keep all performance figures private and separate query mentions, landing-page visibility, and booked work. Google URL Inspection was not performed.
- Next in the rotation, consider a Brooklyn guide on what to request in a hood performance test report. Check the existing testing page and commissioning guide to avoid overlap, and use a field example only if the evidence and publication permission are suitable.

The November 9 draft passed the production build, lint and type validation, and the service and borough regression checks. The 64-URL sitemap passed locally and on the current live site with zero errors and warnings. Browser checks covered all three boroughs at 390px and 1440px. The Manhattan guide and links were reachable, the existing Garland feature was present, and two simulated commercial inquiries retained the Manhattan page source and exhaust-fan category. No lead email was sent. This draft awaits approval before merging and production verification.


## Brooklyn hood performance report guide

- Manhattan, Brooklyn, and Queens remain the primary content markets. The Manhattan rooftop fan upgrade is merged in PR #21.
- This draft adds a Brooklyn operator guide to specifying written hood test findings. It covers the equipment and complaint, operating conditions, measured airflow versus capture observations, limitations, completed adjustments, and follow-up recommendations. The Brooklyn ventilation page links to the guide, which leads to the existing performance testing inquiry.
- The guide describes general reporting practice with an illustrative scenario. No customer, field measurement, test result, or project approval is claimed. Technical context uses the [ASHRAE kitchen ventilation chapter](https://handbook.ashrae.org/Handbooks/A19/SI/a19_ch34/a19_ch34_si.aspx) and [Accurex hood manual](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/470399_canopyhoods_iom.pdf).
- One article enters the sitemap and the Brooklyn page modification date is updated. Existing borough routes, service forms, and tracking are retained. This draft awaits review before publication.

The Brooklyn draft passed the production build, all 65 sitemap checks, and service and borough regressions. Browser checks at 390px and 1440px verified navigation from the Brooklyn page to the article and then to the commercial performance testing inquiry, the article canonical, and visible FAQs matching the markup. The live Manhattan release separately passed the 64-URL sitemap audit and the guide was verified on the public page.


## November 16, 2026 — Hood testing service page upgrade

- Prioritize ventilation and commercial HVAC content for Manhattan, Brooklyn, and Queens, with New Jersey secondary and cooking equipment coverage retained. All three existing borough pages already route readers to the four equipment service hubs.
- Update the existing Brooklyn report draft, PR #22, on main through PR #25. The hood testing service page now helps customers scope a visit for smoke during service, an equipment change, or a complaint involving building HVAC. It connects readers to the Brooklyn report checklist, the HVAC and makeup air guide, and the existing performance testing form.
- General testing guidance draws on the [2023 ASHRAE kitchen ventilation chapter](https://handbook.ashrae.org/handbooks/A23/IP/a23_ch34/a23_ch34_ip.aspx). The guidance describes observations and records to share before a visit. It makes no new field-job claim.
- The live baseline and draft are verified separately. The draft retains the current site metadata and call flow and adds the same single article planned in PR #22. Private search figures remain outside the repository. The Windsor trial returned the latest finalized window but blocked the preceding 28 days.
- Next, consider a Queens makeup air no-heat service upgrade after checking for overlap with the existing HVAC and makeup air guidance.

Validation completed November 16. The production build, sitemap audit of all 65 draft URLs, and service, borough, and search discovery checks passed. At 390px and 1440px, the Brooklyn guide led to the service page and its request form. Two simulated inquiries retained the commercial qualification, performance testing category, and originating page. The live baseline separately passed the 64-URL audit and borough and search discovery checks.


## November 30, 2026: Manhattan HVAC maintenance proposal guide (draft)

Manhattan, Brooklyn, and Queens remain the primary content markets, with New Jersey secondary. Rotate from the pending Queens service-page upgrade to a Manhattan guide for restaurant operators and facilities teams comparing recurring HVAC proposals.

- Reviewed current main, README, existing guides and service hubs, recent PRs, and prior run documentation. Main now includes attribution and metadata changes (#27/#28), Google website call tracking (#30), and centered icons (#31). Preserve those changes. The current live sitemap has 64 URLs after the legitimate Union County redirect and sitemap removal in #28.
- PR #29 remains an unmerged Queens draft. Its cold-air service guidance is separate from this proposal-comparison article; do not replace it or create a competing Queens change. That branch's November 23 run notes remain available in the PR. Neither draft is approved for automatic merge.
- Add `/blog/manhattan-commercial-hvac-maintenance-proposal`, explaining how to compare equipment responsibility, tasks versus visit counts, building access, consumables, diagnosis/repair exclusions, and visit reporting. This is procurement and service-planning guidance, distinct from the existing hot-room diagnostic guide and kitchen-maintenance hub. No customer story, measured result, blanket service interval, guaranteed response, or savings claim is invented.
- Link from the existing Manhattan ventilation section and commercial HVAC hub. Route article inquiries to the existing HVAC form, retaining HVAC category preselection, qualified commercial intake, and current attribution. Preserve all three borough canonicals, ventilation intent, project photos, and contextual routes to cooking, HVAC, refrigeration, and ice machines. Repair inquiries for the latter services remain welcome for individual review.
- Technical context checked November 30 against ASHRAE's public [Standard 180 overview](https://www.ashrae.org/technical-resources/bookstore/standards-180-and-211) and [maintenance-management chapter](https://handbook.ashrae.org/Handbooks/A15/IP/A15_CH39/a15_ch39_ip.aspx). Link the overview for context without claiming standard compliance or reproducing a technical maintenance procedure.
- One article adds one sitemap URL; the draft has 65. Update the modification dates for Manhattan, the HVAC hub, and blog index where links change.

### Measurement and next steps

Windsor lists `sc-domain:choosetrue.com` as inactive with `sign_in_again`; field and option discovery fail. Fresh finalized 28-day query/page comparisons, clicks, impressions, CTR, and position are unavailable. Do not present older figures as current or infer booked jobs from search activity. Reconnect and select the property before the next measurement review. Borough query/URL words identify content relevance, not searcher location. Google indexing and booked-job quality were not verified.

After review and approval, verify production and indexing separately. Next prioritize a Brooklyn existing-page improvement using verified service inquiries or permission-appropriate field findings. Avoid another generic location guide. Review both outstanding drafts before accumulating more unapproved work.

Validation completed November 30: production build including lint/type checks passed. The 65 generated draft pages passed sitemap audit (zero errors/warnings), service, borough, and discovery checks through a scratch-only file transport. Service regression now verifies article discovery from Manhattan/HVAC/blog, the HVAC inquiry route and preselected category, commercial qualification, and visible/schema FAQ agreement. Live production separately passed the 64-URL HTTP audit and borough/discovery checks. Browser and deployed-preview checks are recorded separately when available; no real inquiry was sent.


## December 21, 2026: HVAC maintenance scope and Manhattan draft refresh

Manhattan, Brooklyn, and Queens remain the primary organic content markets, with New Jersey secondary. Reuse pending PR #32 and bring it onto current main through #43. The recently approved oven-first homepage, electric pizza oven and PizzaMaster pages, revised manufacturer wording, Cuppone jobs, field photos, shorter form and tracking are retained.

- Upgrade the existing commercial HVAC page with two practical scope sections: equipment and maintenance tasks before visit frequency; building access, documented findings and separate repair approval. Help restaurant and facilities readers describe a recurring maintenance request without assuming that a visit count includes every task or repair.
- Keep the pending Manhattan proposal-comparison guide and its links from Manhattan/HVAC/blog. Route requests to the existing HVAC form with its hidden `hvac-repair` category. Update draft regression checks to match the approved short form's required business name and commercial-only notice rather than reintroducing the removed selector/checkbox.
- Resolve the guide registry merge by retaining both the new Cuppone job post from main and the pending Manhattan guide. Existing borough titles/canonicals, project features, and the cooking/HVAC/refrigeration/ice-machine hub links remain intact. Repair inquiries for refrigeration, walk-ins and ice machines remain welcome subject to individual review.
- Current live baseline is 67 sitemap URLs after the December oven releases; this draft still adds the one previously proposed guide for 68 URLs. No additional location/service route is created. The pending #29 and #38 content is not imported or represented as live.
- Rechecked the public [ASHRAE commercial HVAC maintenance overview](https://www.ashrae.org/technical-resources/bookstore/standards-180-and-211) December 21 for context. The new sections are service-planning questions and scope clarification, not a technical maintenance procedure, standard-compliance claim or invented customer case. Manufacturer tasks and frequency require installed-equipment review.

Windsor still marks `sc-domain:choosetrue.com` inactive with `sign_in_again`; field/options discovery fails. Fresh finalized 28-day query/page impressions, clicks, CTR and average-position comparisons are unavailable. No stale data is presented as a current trend and no private analytics figures enter the repository. Borough words in queries or URLs indicate content relevance, not the searcher's location. No confirmed Google indexing or booked-job quality dataset was available.

Next: review outstanding drafts before adding another article, then verify any approved release in production and through Search Console. For the next Queens improvement, use approved startup/maintenance field evidence only if it adds information beyond the existing commissioning handoff and pending cold-air guidance. Keep publication, live verification, confirmed indexing and booked work distinct.

December 21 validation: production build including lint/types passed. All 68 generated draft pages passed sitemap, service, borough and search-discovery checks through a scratch-only file transport, with zero errors. Three existing length warnings match production (home and locations descriptions, Cuppone guide title). The live baseline independently passed its 67-URL HTTP audit and borough regression. Updated guide/HVAC integration checks cover discovery links, FAQ agreement, the request anchor, hidden HVAC category and current commercial qualification. Deployed preview/browser checks are recorded separately in PR #32; no real inquiry was submitted. No publication or Google indexing is claimed.


## November 23, 2026: Queens makeup air service preparation (draft)

Manhattan, Brooklyn, and Queens remain the primary content markets; existing New Jersey coverage remains secondary. This run rotates from the Manhattan and Brooklyn work to a substantive upgrade of the existing Queens ventilation page.

### Review and reader benefit

- Current main includes the approved Brooklyn report guide and hood testing upgrade, merged in PR #22 on November 16, and the site-wide GTM installation merged in PR #26 on November 19. The public sitemap has 65 URLs. The three borough pages retain indexable directives, self canonicals, ventilation titles and intent, and contextual links to cooking, HVAC, refrigeration, and ice machine hubs.
- Open PR #27 covers lead attribution and #28 covers broader metadata and credentials. This focused Queens content draft uses current main and leaves those independent proposals for their own review. It does not replace either proposal or change their tracking or credentials work.
- The existing makeup air service page already addresses no-heat calls, while the HVAC guide primarily addresses hot rooms. Add a Queens service preparation section that separates cold air with the fan running, weak or absent supply airflow, and dining-room heating complaints. Link the appropriate existing service pages and the Queens inquiry form. Do not create a second cold-air article or a new location URL.
- Help readers send installed model/options, prior warm-air operation, displayed alarms, recent work, and building-access requirements. Distinguish an untempered supply unit from a heated unit before assuming a heater has failed. Ask only for existing records and accessible operator observations; do not prescribe resets, bypasses, settings, or gas work.
- Preserve the JFK feature, commissioning handoff, all four equipment hubs, existing form fields, per-service tracking, titles, and canonical URLs. Refrigeration, walk-in, and ice machine repair inquiries remain welcome, with individual scope and schedule review. Only the Queens sitemap modification date changes; the URL count stays 65.

### Evidence and measurement

Technical context checked November 23 against [Accurex makeup air configurations](https://www.accurex.com/products/make-up-air-units) and the [XDGX direct-gas IOM](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/482887-direct-gas-r7-5-2023_acx.pdf), particularly the supply-fan and heating troubleshooting sequences. The general explanation is not a diagnosis, new customer job, or claim about the JFK installation.

Windsor no longer lists a connected Search Console account, and field/options discovery for the requested property fails. Fresh query, landing-page, CTR, average-position, and finalized 28-day comparisons are unavailable this run. Reconnect and select the property before the next measurement review; do not reuse older figures as current trends. Public crawlability checks do not confirm Google indexing. Borough words indicate content relevance, not searcher location, and search activity does not establish booked jobs. No lead-quality or booked-job evidence was available.

### Next work

Review this draft before merging. After approval and deployment, verify the Queens addition and form path on production separately. Then rotate to a useful Manhattan commercial HVAC or rooftop-unit maintenance guide after checking existing coverage, using actual field evidence where available. Continue to prioritize substantive existing-page improvements and useful guides over publishing volume.

### Validation completed November 23

- Production build, lint/type validation, and whitespace checks passed. All 65 generated sitemap pages passed the SEO audit with zero errors or warnings. Service, borough, and search discovery regressions passed against the generated production HTML using a scratch-only file transport; these checks do not establish HTTP behavior of the proposed deployment.
- The live baseline independently passed the 65-URL HTTP sitemap audit with zero errors or warnings, plus the borough and search discovery checks. This confirms the existing production content, not publication or indexing of this draft.
- Borough regression coverage now checks the contextual equipment hubs on all three borough pages, the Queens complaint-specific service routes and inquiry anchor, retention of the commissioning guide, and absence of Queens-only guidance on the other borough pages. Existing makeup-air preselection and shared form markup remain intact.
- The managed preview launcher failed because it passed unsupported `--host` arguments to Next.js. Responsive browser checks and a simulated form submission could not yet be completed in that preview. The added layout uses one column on small screens, three columns only at the large breakpoint, and 16px body text. Record any subsequent PR preview checks separately; static markup checks are not browser verification or evidence of lead delivery.

Subsequent PR preview verification: draft [PR #29](https://github.com/jfugate23/choosetrue.com/pull/29) received a successful Vercel preview deployment. All four checks also passed over HTTP against that preview, including the 65-URL sitemap audit with zero errors and warnings. Desktop browser review at a 1363px viewport verified the new section, absence of horizontal overflow, the inquiry anchor, the selectable makeup-air category, and required service/commercial qualification. Mobile viewport testing and a simulated submission remain unverified; no real inquiry was sent. The live three-borough pages returned HTTP 200, retained their self canonicals without X-Robots-Tag exclusions, and did not contain the proposed Queens section. This remains a draft rather than a production release or confirmed Google indexing.


## December 7, 2026: makeup air inquiry preparation and draft refresh

Manhattan, Brooklyn, and Queens remain the primary content markets; New Jersey remains secondary for this work. Reuse Queens draft PR #29 after reviewing main, README, applicable instructions, this backlog, recent PRs, and prior runs. The shorter form in merged PR #35 no longer has a service selector, so the pending draft's selector instruction must change before publication.

### Improvement prepared

- Add practical cold-air/no-heat visit preparation to the existing makeup air repair page: distinguish airflow from heating, identify the installed model and options, label existing temperature observations by location and time, and coordinate equipment access. Do not ask operators to obtain internal measurements or diagnose a failed part.
- Route the Queens guide's makeup air request directly to the dedicated service form with its hidden `makeup-air` category. Retain the general Queens inquiry anchor for other complaints. Remove the obsolete instruction to select a category. Other ventilation pages retain their existing form behavior.
- Refresh #29 on main through #35, preserving the December Cuppone writeup, newer NJ coverage, shorter form, business-name qualification and commercial notice, attribution, call tracking, home page and photos. PR #32 (Manhattan HVAC proposals) and #36 (field-photo sections) remain separate pending reviews. Do not create competing articles or reuse their unmerged findings as published evidence.
- Rechecked manufacturer context December 7: [Accurex makeup air configurations](https://www.accurex.com/products/make-up-air-units) and [XDGX direct-gas operating manual](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/482887-direct-gas-r7-5-2023_acx.pdf). These support distinguishing fan/heating operation and checking the installed configuration; no job-specific readings or outcome are claimed.
- Retain all three borough canonicals, ventilation intent, project evidence, and contextual equipment hub links. Refrigeration, walk-in and ice-machine repair inquiries remain welcome with scope and schedule confirmed individually. No hood or duct cleaning. This refresh adds no new sitemap URL.

### November scorecard and current measurement limits

- Published growth work: Queens commissioning-to-maintenance guide (#19, merged November 4); Manhattan fan-service page upgrade (#21, November 9); Brooklyn hood report guide plus hood-testing page upgrade (#22, November 16). This delivered two guides and two meaningful existing-page upgrades across those three PRs.
- November drafts still awaiting approval: Queens cold-air page work (#29, prepared November 23) and Manhattan HVAC proposal guide (#32, November 30). A tested draft is not a published change.
- Other November releases included metadata, attribution, call tracking, icons and service-area wording. Preserve these legitimate subsequent changes.
- No complete November query/page or borough visibility scorecard is available. Windsor currently lists the property as inactive with `sign_in_again`; field/options discovery fails. Fresh finalized 28-day impressions, clicks, CTR and position comparisons cannot be produced. No private analytics figures are included here. Query/URL borough words indicate content relevance, not searcher location.
- No verified booked-job or lead-quality dataset was available for this run. Search clicks and call-click events are not booked work. Google indexing has not been verified by URL Inspection.

### Next work

Review the refreshed #29 and pending #32 before adding more unapproved articles. After approval, verify the deployed routes separately and check Google indexing with restored account access. Next borough content priority is Brooklyn; coordinate with pending #36 so any useful field evidence is reviewed once and no customer details or unapproved outcomes are copied into new content.

December 7 validation: production build including lint/types passed. All 65 generated pages passed sitemap, service, borough and search-discovery checks using a scratch-only file transport. Zero errors; two pre-existing length warnings match production (locations description and Cuppone article title). Live production independently passed its 65-URL HTTP audit and main-branch service/borough checks. The regression covers the Queens-to-makeup-air inquiry route, one matching form anchor, preparation before intake, and existing hidden service categorization. Browser/deployed-preview checks are recorded in the PR separately; no real inquiry was sent. This remains a draft, not a production release or confirmed Google indexing.


## December 21, 2026: Approved three-borough release

Joe explicitly approved merging and publishing PRs #29, #32 and #38 in the December 21 conversation. This approval applies to these three changes; future scheduled runs continue to prepare drafts for review. PR #32 was merged first. Refresh #29 against current main, retaining the Manhattan guide, oven-first pages, PizzaMaster/Cuppone content, photos, shorter forms and tracking. Preserve both run-log histories when resolving the append conflict, and use the release date for the Queens and makeup-air page changes.

All three changes were combined locally before release. Build including lint/types and all four SEO scripts passed over 68 generated pages via scratch-only file transport with zero errors and three existing metadata length warnings. Live deployment verification is separate and will be recorded in the PR after release. Mobile viewport and lead-email delivery remain unverified; no real inquiry was submitted. Search Console remains unavailable pending sign-in, so no indexing or performance improvement is claimed.


## December 14, 2026: Brooklyn follow-up after a ventilation repair (draft)

Manhattan, Brooklyn, and Queens remain the primary content markets, with New Jersey secondary. Rotate back to a substantive upgrade of the existing Brooklyn ventilation page. Current main remains through #35; preserve all newer approved form, attribution, call tracking, coverage, Cuppone project content, and photo changes.

### Reader benefit and scope

- Add a Brooklyn follow-up section for a repaired fan with remaining smoke capture trouble or a recurring fault. Help readers distinguish the complaint, retain the repair record, and describe operating conditions and available measurements before approving more parts or testing.
- Link directly to the existing hood performance testing request anchor, which supplies its `performance-testing` category automatically. Retain the general Brooklyn inquiry route and existing report guide for other needs. The page keeps its ventilation title, H1 and canonical; no new city/service URL or blog article is created.
- Preserve contextual cooking, HVAC, refrigeration/walk-in and ice-machine service routes. All repair inquiries remain welcome for individual equipment, scope and schedule review. No new job, customer, measured reading, diagnosis, repair result, warranty authorization or response promise is invented.
- Technical context checked December 14 against [Accurex Kitchen Hoods IOM, troubleshooting pages 28–29](https://content.accurex.com/accurex-cms-prod/docs/default-source/ioms/470399_canopyhoods_iom.pdf). It distinguishes fan performance, capture, balance reports and supply conditions. The new text asks for observations and records; it does not reproduce technician adjustment procedures or invite changes to safeties or fan speeds.
- Reviewed README, applicable instructions, this growth record, prior run reports, main and recent PRs before selection. #29 (Queens/makeup air), #32 (Manhattan HVAC proposal), #36 (field photos) and #37 (authorization wording) remain separate pending reviews. None changes this Brooklyn follow-up section; this focused page upgrade avoids competing photos, brand claims or articles.
- The December 7 run refreshed #29 and recorded the November scorecard in that draft. It remains unmerged; do not represent it or #32 as live. This run leaves both intact. Only Brooklyn's sitemap modification date changes and the sitemap URL count remains 65.

### Measurement and next work

Search Console remains inactive in Windsor with `sign_in_again` on December 14, and field/options discovery fails. Fresh finalized 28-day query and landing-page comparisons, impressions, clicks, CTR and position are unavailable. Restore the property connection before evaluating fresh search trends; no private metrics are included here. Borough query/URL terms indicate content relevance rather than the searcher's location. No booked-job dataset or URL Inspection indexing confirmation was available.

Next prioritize review and production verification of the outstanding drafts, then use approved field evidence for a Queens or Manhattan guide only where it adds information beyond the existing commissioning, HVAC and oven coverage. Do not accumulate interchangeable articles. Publishing, public crawlability, Google indexing and booked jobs must be reported separately.

December 14 validation: production build including lint/types passed. All 65 generated pages passed sitemap, service, borough and search-discovery checks via a scratch-only file transport. Zero errors; the same two pre-existing production length warnings remain. Live production separately passed the HTTP sitemap audit and borough regression. The updated regression checks the Brooklyn follow-up section, both inquiry routes, one testing form anchor and its hidden service category. No real inquiry was sent; deployed-preview and browser verification are recorded separately in the PR.


### December 21 Brooklyn release integration

Refresh the approved #38 on top of the Queens and Manhattan release, retaining all run histories and the December oven, photo, manufacturer and intake changes. Resolve the shared sitemap block with the actual release date for all three borough page updates. The Brooklyn follow-up section, performance-testing inquiry route and existing general inquiry remain the substantive change. No additional article or URL is added. Final public verification is recorded in PR #38 separately from merge status and Google indexing.


## December 28, 2026: Pizza oven repair service-record guide (draft)

Manhattan, Brooklyn and Queens remain the primary organic content markets, with New Jersey secondary. Current main is d1ac1b3: Joe approved the manual release of #29, #32 and #38 on December 21, and all three were merged and verified on production. That approval applied to those changes; this new work remains a draft. Recent PRs and the prior run histories were reviewed; no open PR competes with this topic. Preserve the subsequent oven-first site, brand wording, field photos, shorter qualified intake and attribution/call tracking.

Prepare `/blog/commercial-pizza-oven-repair-service-record` for operators following up after a commercial pizza oven repair. The existing uneven-cooking article covers observations before the initial call. This guide instead separates completed repairs, recommended work, documented operating checks and limitations, settings records, approval responsibility and follow-up scope. It gives a multi-oven or stacked-deck kitchen a clearer record to share between shifts and with a technician. Link from the existing Queens equipment section, cooking hub and blog. Article inquiries reach the existing cooking form with its `cooking-repair` category and required business name. Keep Queens ventilation intent, JFK evidence and its four equipment-service routes intact; add one article rather than a new city/service page.

The guide refers to the already-published Queens/Brooklyn Cuppone writeups without inventing another job, measurement, test outcome or permission. It is service-record planning guidance, not a manufacturer repair procedure. It prescribes no settings, access to internal components or service-menu changes, and adds no technical performance, warranty, authorization, parts or response claim. Existing brand pages and approved evidence remain authoritative. Repair inquiries for refrigeration, walk-ins and ice machines remain welcome for individual review; no hood or duct cleaning is added.

December 28 measurement: Windsor discovery lists `sc-domain:choosetrue.com` inactive with `sign_in_again`. Field and option discovery fail because no Search Console account is configured. A latest-finalized 28-day versus preceding-28-day query/page comparison is unavailable; no stale metrics substitute for it, and no private analytics enter the repository. Borough words in a query or URL indicate content relevance rather than searcher location. No confirmed Google indexing or booked-job dataset is available.

Validation: production build including lint/types passed. All four SEO checks passed over 69 generated draft URLs through scratch-only file transport, zero errors and three pre-existing metadata-length warnings matching the live 68-URL audit. Added integration checks cover discovery from Queens/cooking/blog, the cooking inquiry anchor and category, required business qualification, and visible/schema FAQ agreement. Live borough regression passed separately. Canonicals, titles, directives, service routing and existing project evidence remain intact. The guide uses the existing article template and the Queens addition is a normal wrapping paragraph/link; no new layout or form logic is introduced. Responsive source was reviewed; browser/mobile viewport testing and end-to-end email delivery are unverified because the browser environment is unavailable. No real inquiry submitted. Deployed-preview verification is recorded separately in the PR when available.

Next: review this draft, then verify any approved release on production. Restore Search Console access before judging visibility changes or indexing. Rotate the next substantive content review toward Manhattan cooking/combi-oven service using permission-appropriate field evidence if it adds information beyond the current case notes. Do not create another interchangeable borough article to meet a volume target.
