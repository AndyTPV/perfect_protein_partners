# Fictional QR verification prototype

This isolated prototype adds `/qr-prototype` without editing the existing marketing pages or their demonstration. It is hidden in the production environment and carries noindex metadata.

The page demonstrates consumer record states and a local approval-gate simulation. All products, quantities, dates, tiers and permissions are fictional. It stores nothing and performs no actual eligibility decision, staff authentication, publication or partner delivery. Controls reset on reload. Client simulation is not an authorization mechanism.

The current-host QR export is a test asset labelled DEMO-NOT-FOR-PACKAGING. Never print a preview URL on a real partner label. Final production routes, data, permissions, validity, administration and artwork require separate review and implementation.

Run `npm test`, `npm run lint`, and `npm run build`. The verification tests cover exact expiry, status precedence, invalid dates, a field-by-field public projection and all simulated approval gates. They do not verify a real database, staff permissions or consent workflow.
