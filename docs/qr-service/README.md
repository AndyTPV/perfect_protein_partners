# Fictional QR verification prototype

This isolated prototype adds `/qr-prototype` without editing the existing marketing pages or their demonstration. It is hidden in the production environment and carries noindex metadata.

The page demonstrates consumer record states and a local approval-gate simulation. All products, quantities, dates, tiers and permissions are fictional. It stores nothing and performs no actual eligibility decision, staff authentication, publication or partner delivery. Controls reset on reload. Client simulation is not an authorization mechanism.

The current-host QR export is a test asset labelled DEMO-NOT-FOR-PACKAGING. Never print a preview URL on a real partner label. Final production routes, data, permissions, validity, administration and artwork require separate review and implementation.

Run `npm test`, `npm run lint`, and `npm run build`. The verification tests cover exact expiry, status precedence, invalid dates, a field-by-field public projection and all simulated approval gates. They do not verify a real database, staff permissions or consent workflow.

## Consumer presentation revision

`/qr-prototype` is the concise presentation: product banner, authorized findings and amino acid graph. A small Design preview label identifies its review status; all quantities and product data still come from the fictional fixture. The original detailed lifecycle and local approval/delivery simulation remain available at `/qr-prototype/workspace`. The simulation's QR points to the concise consumer view. This split does not implement real permissions, approval or publication, and does not modify the Phase 2 release candidate.
