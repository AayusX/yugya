# YUGYA Storefront

A separate Next.js application for the YUGYA digital-services storefront. It lives beside the existing company website so the current `app/` website and its static GitHub Pages deployment remain untouched.

## Local development

```bash
cd storefront
npm install
npm run dev
```

Open http://localhost:3000.

## Production deployment

Deploy this folder as its own Next.js project (for example, on Vercel):

- Repository: `AayusX/yugya`
- Root directory: `storefront`
- Framework: Next.js
- Build command: `npm run build`
- Install command: `npm install`
- Output directory: leave the platform default
- Add the custom domain: `store.yugya.com`

Then add the DNS record requested by the hosting provider for `store.yugya.com`. Keep the existing `www.yugya.com` and apex-domain records unchanged. The root website continues to deploy from the repository root using its current static export workflow.

## Current milestone

The first storefront milestone includes a separate branded layout, responsive catalog, searchable/filterable service listings, configurable service preferences and a client-side package shortlist. The shortlist persists in the browser and prepares one combined email enquiry; it is not a submitted order. Customer accounts, checkout, payment processing, pricing administration and database-backed orders are later milestones.


## Ecommerce catalog update

The storefront opens directly into a shopping-style service catalog, without a promotional homepage hero or company-story sections. Service cards use relevant stock photography from Unsplash via remote image URLs. The catalog includes category filters, search, sorting, individual service cards and a multi-service package selection bar. An internet connection is required for remote photography.
