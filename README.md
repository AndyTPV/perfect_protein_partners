# PPP website — Phase 2 review

This preview preserves the established site design while focusing on independent protein evaluation, comprehensive objective reporting for every applicant and conditional product-specific seal approval.

## Run

```sh
npm ci
npm test
npm run lint
npm run build
npm start
```

## Routes and examples

Primary pages: Home, The PPP seal, Evaluation & reporting, About PPP and Evaluation enquiry. The retired consulting route `/opportunities` redirects to `/testing#srt`. Existing `/process` and `/transparency` redirects and legacy section anchors remain. `/review` remains a not-found page.

The packaging QR opens a native dialog on click and the same summary at `/products/partner-protein-example` on scan. The QR uses the current browser origin; its server fallback uses the current deployment origin if available. The example has noindex metadata and is unlisted; noindex is not an access-control mechanism. Vercel Preview authentication may require access on the scanning device.

All Partner Protein example data and packaging are fictional. The report preview uses mg per 1 g protein; the QR example uses quantities per 100 g product. Both share the same ranked fictional profile, highlight exactly the five lowest quantities and distinguish the illustration from SRT scoring. The QR summary's 96% ratio compares measured amino acid mass with declared protein, not a quality score.

## Enquiries and isolation

The form only calls Turnstile and Resend when `VERCEL_ENV=production`. Local and Vercel Preview builds validate enquiries without sending email. Preview robots block indexing, metadata uses noindex/nofollow and Analytics runs only in production. Use fictional details when testing.

Production requires `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Configure values in Vercel, never in source. The existing production delivery and challenge configuration are unchanged.

## Review status

The earlier walkthrough in `docs/andy-review.md` is retained as historical context; the revised business scope supersedes earlier consulting-related decisions. Exact evaluation criteria, lab arrangements, reassessment, public verification/disclosure policy, reporting scope and scientific claims still require final review. No merge, production promotion or domain switch is authorized by the preview workflow.
