# ULKA owner login

Owner sign-in: `/admin/login`. The public footer's Admin console entry goes through the protected `/admin` route. All links from inside the dashboard back to the public website have been removed; Sign out replaces Back to store.

## Authentication

- Vercel Routing Middleware checks the owner session before serving `/admin` and its subpaths. The React boundary also checks `/api/admin-auth` before loading the dashboard, including entry from client-side navigation. It rechecks when the page regains focus and every minute.
- Login runs in a server-side Vercel Function. Server-only `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` and `ADMIN_SESSION_SECRET` are sensitive Vercel environment variables, never `VITE_` values. The supplied credentials are not committed or prefilled in the browser.
- Password verification uses Node scrypt with a random salt, N=32768, r=8, p=3, and constant-time comparison. JOSE issues/verifies an HS256 owner session with fixed issuer, audience, subject and a one-hour expiry.
- The `__Host-ulka-admin` cookie is host-only, Secure, HttpOnly, SameSite=Strict and Path=/. Logout clears it. Session responses and admin documents use private/no-store caching. Rotating the signing secret invalidates all sessions; a previously copied cookie remains valid until expiry unless that secret is rotated.
- POST requests require same-origin JSON, bounded input and matching action parameters. Vercel Firewall limits login to five attempts per IP in fifteen minutes, with a per-function backstop. Logout and session checks do not consume that login allowance.
- Authentication fails closed if server configuration is absent. There is no browser-storage authentication flag or client-side password comparison.

The operational dashboard remains the agreed sample-data/browser-local preview. Login does not create a shared orders database, process payments or enable courier booking. Replace the shared-in-chat password before using real customer data. MFA, self-service password recovery and multiple staff accounts are outside this single-owner release.

## Design and validation

Software administration sign-in, one screen. Uses ULKA's existing glass perfume image, ivory paper, charcoal controls, Instrument Serif and Manrope. The Awesome Design Apple reference informed neutral surfaces and spacing; existing ULKA typography and branding are preserved. No new stock images, shader effects, motion loops or promotional sections. Inputs support password managers, keyboard focus and password visibility; controls have restrained hover/press feedback and respect reduced motion. Mobile uses a single-column form with a black wordmark.

Focused tests: `node check-admin-auth.mjs`, plus the existing admin-preview, route and storefront checks. Production build includes TypeScript. The auth test checks valid/invalid credentials, expiry, cookie attributes, logout, same-origin/body/method validation, throttling, middleware redirects and missing configuration. Local browser screenshots use a canonical-route harness because the design screenshot server ordinarily opens the direct `index.html` path. Live verification follows deployment.

The design skill's desktop and mobile screenshot runs succeeded and were visually inspected. Its responsive layout checker crashed internally (`r.sections is not iterable` / undefined map) before returning findings for this React portal page. No kit files were changed to suppress that error; responsive browser checks supplement the screenshots.

For local API development, run `node --env-file=.env.local scripts/admin-dev.mjs` alongside `npm run dev`. Local secrets are ignored by Git. Production relies on Vercel Functions and Routing Middleware, not the local adapter. Secure-cookie behavior must be verified on HTTPS.

References checked: [Vercel Routing Middleware](https://vercel.com/docs/routing-middleware), [JOSE](https://github.com/panva/jose), [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).
