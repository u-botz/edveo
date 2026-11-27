# EDVEO website

Educational growth and consultancy website built with Next.js 16, React 19 and TypeScript.

## Development

```sh
npm ci
npm run dev
```

Run `npm run build` to verify the production build and `npm start` to serve it.

## Content and routes

The consultancy website includes the homepage, `/services`, `/approach`, `/about`, `/technology` and `/contact`. Shared service, process and audience copy lives in `src/lib/consultancy.ts`. Contact details live in `src/lib/companyPublicInfo.ts` and `src/lib/contactEmail.ts`.

The contact form prepares a message in the browser. Visitors review it and choose WhatsApp or their email application to send it. It has no submission API and does not persist the enquiry. No message is sent by preparing the draft.

Legacy marketing URLs redirect to the relevant consultancy pages. Existing authentication routes remain available. The sitemap lists the current public marketing pages. Set `NEXT_PUBLIC_SITE_URL` to override the canonical origin, which defaults to `https://edveo.co`.

## Brand and research

Positioning and the five capabilities follow the supplied EDVEO company overview deck. The supplied L2 logo is preserved at `public/edveo-brand.png`; the header displays its mark through CSS framing. Ivory, ink and sage establish the new consultancy design.

Research informed the emphasis on institutional goals, connected capabilities, practical implementation and a consultation as the primary next step:

- [EAB Consulting](https://eab.com/solutions/eab-consulting/)
- [BCG Higher Education Consulting](https://www.bcg.com/industries/education/higher-education)

No competitor claims, client counts, results or testimonials are presented as EDVEO evidence.

The campus photograph is illustrative and does not represent an EDVEO client or affiliation. Image source: [Unsplash campus photography](https://unsplash.com/s/photos/campus), image identifier `photo-1559135197-8a45ea74d367`.

## Interactive consultancy refresh

The homepage uses `growth.module.css` and the GrowthSelector, GrowthJourney and ProjectGrid components. Growth priorities prefill the consultation page. The process highlights its active stage as visitors scroll, with a normal vertical layout on mobile. Motion respects the reduced-motion preference.

Customer story drafts live in `src/lib/growth.ts`. The owner requested provisional wording. All three stories and their concept artwork are visibly marked as drafts; no measured results are claimed. Confirm and replace the copy before public publication. `/work` and its story pages are excluded from indexing while in draft. The original customer list, including Rakshak Sainik Academy, remains in `src/lib/consultancy.ts`.

The shorter contact form requires name, institution and one contact detail, with goals optional. It still prepares an enquiry locally for the visitor to send using WhatsApp or email.

## Photography

The website now uses an education photograph in the hero, photographic project covers, and supporting images for expertise, technology and about. Asset definitions are in `src/lib/photography.ts`, files are local in `public/images`, and their source URLs and license are recorded in `public/images/credits.json`.

All seven images are illustrative Unsplash stock photography. They are not evidence of EDVEO staff, client premises or delivered work. Client story covers visibly identify the photography as illustrative, and the project descriptions remain drafts for owner review. Replace them with authentic project assets when available.

Images use Next.js optimization, explicit aspect ratios, responsive sizes, and lazy loading outside the hero. Crops and colour treatment are controlled in `src/app/photography.module.css`.
