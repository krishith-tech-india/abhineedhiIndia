# Abhinitee India website

Editable React and TypeScript source for the Abhinitee India corporate site. Next.js renders each page to static HTML for deployment. The brochure controls public copy, specifications, leadership and contact details. The site design uses the brochure emblem and real tooling and facility photographs.

## Local development

Use Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Run `npm run check` to type-check the source and verify catalogue links, static media and both PDFs. The development command stages the version-matched PDF.js worker from the installed dependency.

## Editing the website

| To change | Edit |
| --- | --- |
| Header, navigation, mobile menu or footer | `src/components/SiteChrome.tsx`. Both components are mounted once in `src/app/layout.tsx` and shared across routes. |
| Phones, emails, unit addresses and map queries | `src/data/site.ts` |
| Product names, specifications and galleries | `src/data/tooling.json`, `src/data/components.json` and `src/data/media.json` |
| Tool room machinery at `/tooling/#machinery` | `src/data/machinery.csv` supplies the brochure values. Keep the eight original columns and leave unavailable fields blank. `src/data/machinery.ts` groups entries by machine name. |
| Leadership, clients and end customers | `src/data/company.json` |
| Colour, type, spacing and breakpoints | `src/app/site.css` |
| Page copy and section order | The corresponding page in `src/app/` |
| Brochure files | `public/documents/`. The embedded and downloadable PDFs have distinct filenames and actions. Update the integrity checks together with any approved replacement. |

The asset catalogue records the source path for each responsive derivative. The brochure emblem was cropped from the original cover and keeps its “Since 2016” mark. Product measurements show the values printed in the brochure, which does not give an explicit length unit for these rows.

## Inquiry delivery and maps

The contact page uses a provider endpoint configured through `NEXT_PUBLIC_INQUIRY_FORM_ENDPOINT`. Copy `.env.example` to `.env.local`, set that variable to the public Formspree endpoint for the company-owned form, and set the form’s verified Target Email to `marketing@abhiniteeindia.com` or the company’s chosen brochure inbox. The endpoint is public configuration. Account credentials belong in the provider account. Submit a test inquiry after deployment and verify that it reaches the inbox. Until an endpoint is configured, the form shows the brochure email as its alternative. [Formspree form setup](https://help.formspree.io/articles/building-your-form/building-an-html-form/)

Both displayed addresses come from the brochure. The Unit 2 map uses the coordinates returned for PAP A-16 in Google Maps. Google Maps did not resolve PAP A-15 to the correct plot, so Unit 1 shows an area map and phone directions. Add the company-confirmed Unit 1 coordinates to its `mapPin` field in `src/data/site.ts` to enable plot-level directions.

## Static deployment

Set `SITE_ORIGIN` to the canonical HTTPS origin, then run `npm run build` when a production export is requested. The `out/` directory can be served by a static host. Configure directory indexes for trailing-slash routes and use `404.html` for missing pages. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

Serve both brochure URLs with the PDF content type. Serve `Abhinitee India.pdf` with `Content-Disposition: attachment; filename="Abhinitee India.pdf"` and serve the web edition inline with byte ranges where available. For a host with a per-file limit below 107 MiB, publish the same full-quality file on an attachment-capable origin, set `NEXT_PUBLIC_BROCHURE_DOWNLOAD_URL` to that URL, then omit the 107 MiB copy from the **deployment upload**. The editable source retains both supplied PDFs. Verify the download's bytes and filename on the selected host.

On replacement of the old site, map `/home` to `/`, `/about` to `/company/`, `/facilities` to `/capabilities/`, `/contact-us` to `/contact/` and `/brchure` to `/brochure/`. Redirect `/service` to `/tooling/` and point supported `product` query variants to `/products/hpdc/`, `/products/lpdc/` or `/products/gdc/` as appropriate. Keep `/clients/`.
