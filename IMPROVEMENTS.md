# Buckeye Plumbing: spec site notes

Talking points for the walkthrough with the owner. None of this appears on the site itself.

## Pages

| File | Page | Purpose |
|---|---|---|
| index.html | Home | What Buckeye does, who to call, six service tiles, how a visit works, reviews, awards, $10 coupon, service area |
| emergency-plumbing.html | Emergency plumbing | 24/7 calls, what counts as an emergency, three-county coverage |
| drains-and-sewer.html | Drains and sewer | Drain cleaning, toilets, grease traps, sewer jetting, camera inspection, restaurant plans |
| water-heaters-and-water.html | Water heaters and water quality | Tank and tankless heaters, testing, smelly or cloudy water, filtration, carbon filters, well pumps |
| repairs-and-leaks.html | Leaks, repairs and remodels | Leak detection, repairs, installs, renovations, inspections, repiping |
| backflow.html | Backflow testing | Annual certification, repair, install, how pricing works, Backflow Team line |
| about.html | About | Kevin Gillum's story, team photos, commercial and new construction, awards, community |
| contact.html | Request a quote | New three-step quote form, all office phone lines, address, payments, hours |

## Problems on the current site

1. Homepage typos a new customer will notice: "fom the Kitchen Sink", "maitenance", "ready handle your plumbing needs". https://www.buckeyeplmg.com/
2. The homepage hero says only "PLUMBING SERVICES" and gives no clear next step. https://www.buckeyeplmg.com/
3. 14 service pages share the same generic copy. The Tankless, Water Heater, Repairs, Leak Detection and Sewer Jetting pages say almost nothing about the service itself. https://www.buckeyeplmg.com/plumbing-services/tankless-water-heater/
4. The Sewer Inspection page talks about water filtration and well pumps, not sewer cameras. https://www.buckeyeplmg.com/plumbing-services/sewer-inspection/
5. The service request form asks "I need help with" and offers office departments (Accounting, Purchasing, Human Resources), not plumbing problems. https://www.buckeyeplmg.com/service-request/
6. The contact page lists eight phone numbers with no labels for which one to call, and no hours or email anywhere on the site. https://www.buckeyeplmg.com/contact-us/
7. Every service page promotes printable coupons but the coupons only live on a separate page. https://www.buckeyeplmg.com/special-offers/

## What the new design does

- **14 thin pages become 5 distinct service pages.** Each one lists the specific jobs (six on most pages), answers real questions from their own FAQ page, and has a "Get a quote for this" button on every job.
- **Quoting service (requested).** contact.html is a three-step quote form: pick the problem, pick timing and property type, then contact info. It prefills from any "Get a quote" button (`?service=` and `?job=`), flags emergencies with a "call now" prompt, and shows a summary on submit. Before launch it needs a form backend (their current WordPress form, Formspree, or the CRM) so requests reach the office.
- **One phone number up front.** (561) 282-5393 sits in the header, the hero and a sticky mobile call bar. The other seven lines are labeled by area on the quote page.
- **Trust shown up front:** since 1983, 24/7, BBB A+, Best of Palm Beach County, three real customer quotes, the award badges.
- **The technician conduct promises** (own mat, shoe covers, pricing before work, cleanup) appear as a short checklist. Right now they're buried in every service page.
- **The coupon** now shows on the pages where it applies, with the backflow and water services exclusion spelled out.

## Brand notes

- Logo: their current PNG, https://www.buckeyeplmg.com/wp-content/uploads/2023/03/buckeye-plumbing-logo-web1.png
- Colors: taken from the logo. Blue #0070c9 (`--brand`, darker `--brand-dark` #00569c, light `--brand-soft` #e6f3fe) and orange #e88028 (`--accent`, lighter `--accent-light` #f5a35c), set as tokens on :root in styles.css. Charcoal #16191f stays as the dark section color.
- Type: Archivo for headings, Source Sans 3 for text.
- Motto kept: "An Honest Difference."

## Before launch checklist

- [x] Brand colors set from the logo (blue and orange)
- [ ] Wire the quote form to a real inbox or CRM and test a submission
- [ ] Confirm the address city. Contact page says West Palm Beach 33411; Wellington The Magazine (2023) says Royal Palm Beach
- [ ] Confirm service@callbuckeye.com still works and whether to show it (left off for now)
- [ ] Confirm which of the 8 phone lines are still active
- [ ] Owner approves copy; then remove `noindex,nofollow` from every page
- [ ] Rewrite photo alt text after viewing each photo (current alt text comes from file names)
- [ ] Get larger originals of the service photos; several are 250 px thumbnails
- [ ] Set up 301 redirects from the old /plumbing-services/ URLs to the new pages

## Sources

- https://www.buckeyeplmg.com/ (services, reviews, awards, logo, photos)
- https://www.buckeyeplmg.com/about/ (founding story, motto, mission, team photos)
- https://www.buckeyeplmg.com/contact-us/ (phones, address, map, payment link)
- https://www.buckeyeplmg.com/service-request/ (service area towns)
- https://www.buckeyeplmg.com/special-offers/ ($10 coupon and exclusions)
- https://www.buckeyeplmg.com/faqs/ (FAQ answers used on service pages)
- https://www.buckeyeplmg.com/plumbing-services/ (emergency, drain cleaning, backflow, water services, commercial pages)
- https://www.blog.wellingtonthemagazine.com/?p=8884 (two people and two trucks, 80 percent repeat business, Brunswick Ohio, community support)
