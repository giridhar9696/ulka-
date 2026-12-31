# ULKA admin dashboard — proposed scope

Status: owner selected a dashboard preview first, single-owner concept, no courier accounts and payment integration later. The supplied Corbel component guides the theme and motion. The preview is implemented at `/admin`, linked from the footer. A subsequent owner request adds server-side sign-in at `/admin/login`, protected sessions and logout; operational data remains browser-local, with booking and payment integrations deferred. See `ADMIN_LOGIN.md` for the authentication release.

## Current website

The Vite/React storefront stores demo users, addresses, orders, reviews and queries in browser storage. Order payment status is demo-pending; courier and tracking fields are placeholders. There is no shared production database or admin API in the repository. A dashboard reading that storage would only show records from the same browser, not all customers.

## Entry and design

- Add an **Admin console** footer link leading to `/admin`.
- Dedicated login followed by a responsive management interface, inheriting ULKA's ivory, charcoal and restrained typography.
- Sidebar on desktop and accessible menu on mobile. Tables offer search, filters, pagination and clear empty/loading/error states.
- Proposed navigation: Overview, Orders, Shipments, Customers, Products & stock, Discounts, Storefront, Queries & reviews, Reports, Settings.
- The footer link is public; customer data, management actions and integration secrets require authorized server access.

## First release

### Overview and reports

- Today/week/month/custom date filters and previous-period comparisons.
- Order count, collected revenue, refunds, net collected sales, average order value and best-selling fragrances.
- Separate unpaid, paid and COD orders; track COD delivered versus remitted amounts when provider data is available.
- Ready-to-pack queue, delayed shipments, failed delivery exceptions and low-stock warnings.
- Export orders, sales, customers and inventory as CSV, restricted by admin permissions.
- Profit reporting only when product costs, delivery charges, payment fees and refunds are recorded; no guessed profit numbers.

### Orders

- Search/filter by order number, customer, date, payment, fulfilment and shipment status.
- Full order detail: recipient, contact, address, products, quantities, original price snapshot, discounts, delivery charge and totals.
- Separate payment and fulfilment statuses. Fulfilment: New → Confirmed → Packing → Ready to ship → Shipped → Delivered; cancellation and return flows branch from these.
- Internal notes, packing instructions, timestamped activity history, printable packing slips and order documents.
- Address corrections before shipment; after shipment creation, provider-supported changes or explicit cancel/recreate flow.
- Preserve placed-order prices when current catalogue prices change.
- Order cancellation and inventory release with clear reason and confirmation.

### Customers

- Customer list with name, email/mobile, order history, saved addresses, order count and lifetime collected value.
- Customer detail showing order and support timelines, internal notes and repeat-customer information.
- Customer access restricted to the appropriate admin role. No display of passwords or credentials.
- Guest/account distinction if guest checkout is selected for the live store.

### Shipments and dispatch

1. Open a confirmed order and mark it ready to ship.
2. Check recipient/address, pickup location, package weight/dimensions, declared value and prepaid/COD details.
3. Select the configured delivery integration and available service/courier where the account supports it.
4. Review the shipment details and shipping charge before submitting a booking.
5. Create the shipment and retain external order/shipment references and AWB/tracking number.
6. Generate supported shipping labels, invoices/manifests and pickup requests.
7. Show tracking updates, delivery exceptions, cancellation and return-to-origin information supported by that provider.

- Retry failed integrations without creating duplicate bookings. Record request outcomes and give actionable error messages.
- Manual AWB/tracking entry as a fallback, clearly distinguished from an API-booked shipment.
- Shiprocket is a proposed first integration if the owner has an account/API access. Direct Ekart integration requires the owner's applicable API agreement/documentation and credentials; it is not assumed interchangeable with Shiprocket.
- Preview/validate shipment details before any paid/live booking. Credentials are configured in server environment settings rather than exposed in storefront code.

### Products, prices and inventory

- Manage existing Nude Vanilla, Oeno Water and Candy Boo records: name, description, fragrance notes, ingredients/allergen copy supplied by owner, bottle/box images, size and SKU.
- Change selling price and comparison price, with validation and a preview of the storefront result.
- Draft/published/hidden status and featured-product ordering.
- Stock quantities, stock adjustments with reasons, low-stock thresholds and out-of-stock storefront behavior.
- Reserve stock during the chosen checkout lifecycle and reconcile it on expiry, cancellation and returns.
- Per-product shipping weight/dimensions, with package presets for multi-bottle orders.

### Discounts

- Product sale pricing plus fixed-amount or percentage coupon codes.
- Start/end times, minimum order value, total/per-customer usage limits and product eligibility.
- Explicit stacking rules, maximum discount and free-shipping offers if enabled.
- Server-side validation and usage history. Avoid invalid prices or negative totals.

### Storefront controls

- Edit announcement text, optional link, visibility, scheduled dates and ordering of multiple messages.
- Preview announcement changes before publishing.
- Shared content changes apply across all customers' devices.
- Manage contact details, social links, FAQ answers and policy content using owner-approved copy.
- Product media changes remain separate from rebuilding the custom coin or redesigning site components.

### Support and reviews

- Query inbox with customer/order reference, status, assignee if staff access is enabled, notes and resolution history.
- WhatsApp handoff with a prefilled message; sending still requires the administrator's action unless an approved business messaging integration is configured later.
- Review moderation: approve/hide/report, with original review retained and action logged.

### Payments and returns

- If selected: Razorpay order/payment references, verified payment events, paid/failed/pending/refunded states and reconciliation.
- COD eligibility and separate pending/remitted collection states.
- Return requests, reasons, eligibility decisions, returned-stock inspection and refund status.
- Provider-supported refund actions with explicit amount review and confirmation; manual reconciliation fallback clearly labelled.
- Customer-facing policies, tax/invoice details and refund rules must come from the owner.

### Settings and operating controls

- Store identity, support contact, pickup locations, package presets, delivery charges and supported payment methods.
- Single-owner access initially, or Owner/Operations/Support permissions if selected.
- Server-checked authorization, sign-out, session expiry and optional multi-factor authentication.
- Audit history for changes to prices, discounts, announcements, stock, orders and shipments.
- Integration health, webhook failures, retry queue and backup/recovery arrangements for the selected backend.
- Demo data excluded from real sales and operational queues.

## Proposed technical direction

- Preserve the existing storefront and add a separate React/TypeScript `/admin` area.
- Recommended if no backend exists: Supabase database/auth/storage, with restricted data policies, and Vercel server endpoints for privileged mutations and courier/payment integrations.
- Store orders and catalogue settings centrally; update storefront checkout and content reads to use the same backend. Never make the admin dashboard depend on visitors' localStorage.
- Courier/payment secrets remain server-only. Verify stock, price and discount totals on the server.
- Backend selection and access model are not final until the owner answers.

## Suggested sequence

1. Database, admin identity/permissions, shared product/order data and footer entry.
2. Overview, customers, orders, catalogue/stock, discounts and announcement editor.
3. Courier integration and shipment lifecycle; payment reconciliation as selected.
4. Returns/support/reviews, exports, operational alerts and release verification.

The dashboard can be reviewed with labelled sample data before real credentials are configured. Live shipping/payment buttons must stay unavailable until their integrations are configured and verified.

## Later options

- Abandoned-checkout recovery and consent-aware customer campaigns.
- Scheduled promotions, bundles, gift messages and loyalty rewards.
- Purchase orders and supplier/batch management as inventory grows.
- Advanced profitability, multiple warehouses and accounting integrations when needed.

## Confirmed decisions

- Build the dashboard preview first, with labelled fictional data and browser-local saves.
- No courier API accounts yet; prepare parcel drafts while booking remains disabled.
- Single owner initially; real owner authentication belongs to the backend phase.
- Payment integration is deferred.

Then collect through the appropriate configuration flow: owner email, pickup location, package weights/dimensions, legal/tax details if applicable, and provider credentials. Do not commit secrets into the repository.

## Implemented preview and reference design

Open `/admin` using **Admin console** in the storefront footer. The supplied Corbel Sales Analytics Dashboard component is adapted in `components/ui/corbel-sales-dashboard.tsx`; its attribution is retained. The interface keeps its rounded monochrome panels, floating icon dock, pill navigation, light/dark themes, animated counters/charts, eased view changes and order-detail sheet. It uses existing React, Tailwind, TypeScript, Framer Motion and Lucide dependencies.

- Dashboard and Orders: illustrative analytics, searchable sample orders, order details and simulated status history. Payment states are samples and do not process transactions. Repeated fragrance lines merge with quantities preserved.
- Products: editable price/comparison price, stock drafts and visibility for three ULKA signatures. Stock remains a draft; it does not reserve stock or enforce checkout availability.
- Customers: searchable fictional directory derived from sample orders. Other visitors' browser records are not collected.
- Shipments: parcel, courier, weight, dimensions, pickup label and packing-note drafts. Nothing is transmitted to Shiprocket or Ekart.
- Announcements: text/link/visibility draft, explicit local storefront preview and restore-defaults actions. The opt-in applies price/visibility and announcement drafts in this browser only. It does not publish the website. Existing placed-order snapshots are retained.
- Discounts: coupon configuration drafts with validation. Coupons are not redeemed by public checkout yet.
- Reports: order-derived sample totals and CSV exports; historical dashboard charts remain separate illustrative analytics. Real collected sales, refunds, remittance and profitability require provider data.
- Queries/reviews: fictional examples with locally saved statuses. Integrations shows unavailable live connections; Guide explains preview boundaries. Theme choice persists locally; other reference settings are a UI demonstration.

Validation: production build, TypeScript, new admin override/restore checks and route checks pass. Existing targeted address/search, personal-page, storefront and WhatsApp checks pass. Browser checks covered desktop and 390px layouts, light/dark appearance, order-sheet/status persistence, product and announcement saves, applying/restoring storefront overrides, coupon drafts and disabled courier booking. No physical-device tests, real authentication, live data integrations, payment or courier actions were performed. Vite retains its large-chunk warning; the admin component loads lazily. The owner subsequently authorized GitHub push and Vercel production release of this preview at https://ulka-zeta.vercel.app/admin; its browser-local/sample-data boundaries remain unchanged.

## Sources checked

- Shiprocket order creation: https://apidocs.shiprocket.in/api/v1/ops/createOrder/
- Shiprocket pickup workflow: https://apidocs.shiprocket.in/api/v1/ops/requestPickup/
- Shiprocket API account setup: https://support.shiprocket.in/support/solutions/articles/43000337456-shiprocket-api-document-helpsheet
- Supabase API key boundaries: https://supabase.com/docs/guides/getting-started/api-keys
