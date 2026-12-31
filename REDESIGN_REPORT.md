# ULKA approved redesign

## Premium owner login release

Added `/admin/login` with ULKA's existing perfume-glass image, serif heading, restrained charcoal controls and responsive ivory form. Server-side Vercel login checks a salted scrypt password hash; JOSE verifies one-hour owner sessions in a Secure/HttpOnly/SameSite cookie. Vercel middleware guards admin documents and the React boundary checks the session before mounting the dashboard. Sign out replaces Back to store; all dashboard-to-public-store links have been removed. Server configuration stays in sensitive Vercel variables; local `.env.local` is ignored and client bundles were checked for credential/secret leakage.

Authentication regression tests cover valid/invalid credentials, expiry, origin checks, input bounds, throttling, logout, middleware redirects and missing configuration. Build/TypeScript, admin-preview, route and storefront checks pass. The deployed Vercel Firewall rule limits login attempts per IP and excludes session checks/logout. Desktop1440 and mobile390 screenshots were visually inspected using the design skill's headless browser; the existing local development server could not be reached by the ECC browser, so live interaction checks follow deployment. Physical devices, MFA, password recovery, multiple staff and the full legacy aggregate are outside this pass. See `ADMIN_LOGIN.md` for implementation, local development and session limitations.

## Corbel-style admin preview

Local preview: http://127.0.0.1:5174/admin — also reachable through **Admin console** in the footer.

The supplied Corbel component now drives the admin theme and motion: rounded monochrome surfaces, floating dock, pill tabs, light/dark themes, animated charts/counters and eased view/order-sheet transitions. Its attribution remains in `components/ui/corbel-sales-dashboard.tsx`; existing Framer Motion and Lucide packages are reused. The admin component loads lazily and its styles are isolated from the public storefront.

Working preview panels include sample orders/customers, product price and inventory drafts, announcement drafts, coupon drafts, shipment preparation, support/review statuses and CSV reports. Local storage retains drafts, simulated order status history and theme choice. Announcement and catalogue overrides require an explicit local-preview action and can be restored. Shipment booking and payment connections remain disabled. No shared database or owner authentication is represented as complete.

Production build and TypeScript pass, along with new admin override/restore and existing route, address/search, personal-page, storefront and WhatsApp checks. Browser verification covered desktop and 390px layouts, light/dark themes, order details, saved drafts and local storefront apply/restore. Final order-sheet check has no console errors/warnings. Physical hardware and the full legacy aggregate suite were not retested; Vite still warns about large chunks. The owner subsequently authorized this preview for GitHub and Vercel production release at https://ulka-zeta.vercel.app/admin. Deployment status and the exact release commit are verified separately in the release record. See `ADMIN_DASHBOARD_BRIEF.md` for implemented scope and the future production plan.

Preview: http://127.0.0.1:5173/

Implemented after the user's “Bingo”: dark architectural still-image hero, centered silver turtle medallion with unrestricted pointer rotation and keyboard controls, uppercase regular-weight wordmark, left text navigation, and right search/wishlist/cart. The later approved refinement reduces the coin another 20%, to approximately 23% of the hero height. The coin is a procedural reference-based recreation with raised shell divisions, outline, head/eye, legs, rivets, lower curve, double rim, textured metal, edge and plain reverse; it is not a scan or an exact reproduction of the source sculpture.

Radiant RR was not supplied. Tenor Sans regular is an explicitly approximate wordmark substitute, loaded alongside the existing Google Fonts. It is not represented as the authentic Radiant RR font.

Three transparent PNG bottle cutouts replace the rectangular photographs in product grids, the colored showcase, related products and product galleries. Soft shadows are retained and supplemented by CSS drop shadows. Original photographs remain available. All products retain their original bottle/box gallery controls and existing packaging photographs.

## Assets

- `public/campaign/dark-interior.png`
- `public/products/nude-vanilla-cutout.png`
- `public/products/oeno-water-cutout.png`
- `public/products/candy-boo-cutout.png`

Created using the built-in image generation tool. Interior prompt: Landscape 16:9 photorealistic architectural photograph for minimal luxury website background. Empty dark charcoal limestone interior, monolithic wall panels, recessed tall doorway at far right, shadowy stone floor at lower 15 percent, soft narrow daylight from far left casting elegant geometric light across wall. Center wall gently illuminated grey charcoal to provide contrast for a silver coin later. Dark moody sophisticated fashion editorial. Real stone texture and architectural photographic realism. No objects, no furniture, no text, no logos, no coins, no products, no people.

Bottle edit prompt, applied separately to each original bottle image with transparency enabled: Precisely remove the background from this existing product photo. Keep this exact perfume bottle, all original printed lettering, cap, glass silhouette, proportions, liquid color and glass reflections unchanged. Output a single complete upright bottle cutout on genuinely transparent background with generous small transparent margin, no room, no floor, no grey rectangle, no props. Retain subtle soft natural contact shadow immediately below bottle, semi-transparent. Do not redesign or generate a different bottle. Preserve all product details.

## Verification

- Production build and TypeScript checking.
- Existing demo commerce regression check: reviews, queries, account/address flow, Buy Now, OTP, payment preview and dispatch preview.
- Browser verification: desktop hero, drag rotation showing the coin edge, bottle grid cutouts, gallery switching and loaded packaging photograph.
- Mobile at 390 × 844: responsive header and hero; no horizontal document overflow.

No publishing or changes to the GitHub fork were performed. Changes are local.

## Approved refinement pass

- Homepage refresh begins on a dark surface. A metallic-grey ULKA wordmark reveals from left to right over 1.1 seconds, holds fully visible for 0.45 seconds, then glides into the header over 1.2 seconds. The architectural background reveals over the final 0.8 seconds, overlapping the final 0.3 seconds of the glide. The coin is never duplicated or repositioned.
- The opening waits for the first coin render. It cleans up on navigation, resize, Escape/Tab, and reduced-motion preference changes. Reduced-motion visitors see the page directly. Internal Home navigation does not replay the opening.
- Coin reduced 20% with darker brushed metal, finer grain and softer relief highlights.
- Product-card bottles reduced 20% across Home, collections and related products; their image surfaces are transparent so the page background continues behind the bottles.
- Fixed the showcase color mismatch by limiting the transparent-background override to `.wash-bottle`, rather than all animated `.wash-move` layers. Champagne, icy blue and blush gradients now follow their fragrance.
- Replaced the obsolete video-intro check with an assertion-based check for refresh replay, coin readiness, logo flight/reveal, cleanup and reduced motion. Production build and demo-commerce check pass. Full legacy test suite was not run.
- Browser verified dark opening with centered wordmark and coin, completed reveal, pink Candy Boo and blue Oeno Water backgrounds, transparent panels and 0.8 bottle scale, mobile layout with no horizontal overflow.

## Solid medallion and GSAP pass

The coin is another 10% smaller, approximately 21% of hero height. Its solid backing, beveled outer edge and double rim surround a sculpted turtle with six recessed shell sections, shaped neck and eye, legs, small dots and the lower curved detail with its larger end dot. The shell recesses do not penetrate the backing. Textured metal, polished relief and a shadow-casting light distinguish the raised parts. It remains a manually modeled interpretation, not an exact scan of the supplied object.

Pointer release waits 1.5 seconds, then GSAP eases the quaternion back to the exact original orientation over 1.15 seconds. A new drag cancels either the waiting period or the active return. Keyboard rotation also returns; Home resets immediately. Reduced motion skips the easing. Unmount kills the tween and disposes geometry, materials, environment and shadow resources.

The intro now uses an actual GSAP timeline loaded through the existing module entry. GSAP core handles the horizontal clip reveal and hold/glide sequence; no extra animation plugin or dependency was needed. The portable build now includes editorial styles as well.

Validation: production build and TypeScript pass; real-GSAP intro assertions cover horizontal clipping, a stationary fully revealed hold, subsequent header movement, refresh replay, navigation cleanup and reduced motion. Coin checks cover finite geometry, all six shell recesses, delay/duration, return to the original quaternion and cancellation. Demo-commerce checks pass. Browser verified the new solid relief, drag and restored pose, refresh opening and mobile layout with no horizontal overflow. Full legacy suite was not run.

## FAQ and shopping-page pass

- Added `/wishlist` and `/cart` as direct-entry routes with the homepage's architectural image, shared metallic wordmark and ivory product surfaces. Header controls navigate to the pages. Wishlist saves locally between refreshes; Cart uses the existing persistent bag and checkout flow. Quantity changes, line removal, empty states and saved-item removal update the UI and totals.
- Every shared Add to bag control now toggles the selected edition: the next click removes the whole bag line, including quantities greater than one. The label changes to Remove from bag and exposes `aria-pressed`. Quantity controls on Cart adjust bottle count separately. Invalid or empty product quantities are rejected.
- Discover fragrance now uses a rolling label, expanding halo surface and turning arrow on hover/focus, plus press feedback. Reduced-motion settings disable those transitions.
- Adapted the supplied ChapterDriftColumns component in `components/ui/chapter-drift-columns.tsx`. The homepage FAQ sits immediately before the shared footer and covers ingredient information, delivery, editions and storage. The coin replaces the stone. Desktop text drifts around a sticky coin; smaller screens stack the text and disable sideways displacement. One responsive coin renderer serves the FAQ, and ScrollTrigger/media-query resources are cleaned up on navigation. Ask ULKA opens the existing contact form without submitting anything.
- The project already has `components.json`, Tailwind 4, TypeScript, `components/ui`, and `src/styles.css`; no CLI setup was needed. Installed the requested Hanken Grotesk, Figtree and Instrument Serif packages. Added `chapter-drift-demo.tsx` as the standalone example, preserving the existing unrelated `demo.tsx`.
- The full formula/allergen list and a guaranteed delivery timetable were not supplied. FAQ copy directs customers to ULKA for confirmation rather than inventing those details.
- Coin backing depth increased 40%, shell relief depth more than doubled, neck/eye depth corrected, and the raised metal darkened with softer highlights and a fine surface texture. No painted white outlines or glow are used. The shared coin remains a manually modeled reference-based recreation.

Validation: production build/TypeScript, updated six-route/history/search tests, dedicated Wishlist/Cart persistence and toggle tests, shared storefront tests, all three product galleries, intro, coin return, and existing demo checkout checks pass. Browser verified Wishlist and Cart, bag removal and empty state, discovery hover, FAQ line-displacement direction, mobile displacement reset and no horizontal overflow, FAQ removal on navigation, and the contact action above the footer. The full legacy aggregate suite was not run.

## Silver reflections, scroll rotation and announcement

- Shared coin now uses neutral silver physical materials: a brushed backing, smoother polished relief, fine bump texture and studio light-card reflections. Filmic tone mapping controls highlights; the relief uses reflected light, with no painted white outlines. This improves metallic rendering but remains a modeled interpretation rather than a scan or an exact photographic replica.
- The FAQ coin makes one full revolution as the reader scrolls through the chapters, using GSAP ScrollTrigger with a 0.6-second scrub. A separate carrier handles scroll rotation so the existing drag-and-return pose remains independent. Reduced-motion settings disable automatic rotation; unmount removes the ScrollTrigger.
- Ask ULKA is a filled dark button with metallic-grey lettering, focus indication and hover feedback. It still opens the existing query form.
- Removed the bottom-left collection link from the home hero.
- Added a 28px black announcement above the navbar on shared routes, with metallic-grey text: “50 ml Extrait de Parfum · Three unisex signatures · ₹1,499 launch price”. Duplicate tracks loop seamlessly; hover or keyboard focus pauses the motion, and reduced motion shows static copy. The intro reserves the bar's height and reveals its text after the opening.

Validation: production build/TypeScript, coin geometry/material/return assertions, splash animation assertions, six-route/product/search/history checks and diff whitespace check pass. Desktop browser verification showed the FAQ coin changing from relief face to edge and reverse while scrolling, and the contact button opened the query form. A 390 × 844 mobile check confirmed the 28px bar/header spacing and no horizontal overflow; the hero link is absent. The full legacy aggregate suite and physical mobile hardware were not checked. No deployment or GitHub write was performed.

## Reference campaign update

Open polished grey turtle reduced 15%, with no circular backing. Turtle geometry and custom SVG wordmark are reference-based recreations. Original-resolution supplied backgrounds now serve the showcase, with cream, blue and pink lettering. The new dark hero uses a charcoal-treated citrus composition. Gallery thumbnails and showcase introduction/Discover button removed. Product bottle/box and About bottles alternate every four seconds using softened crossfades, disabled for reduced motion. About signatures use warm ivory and fragrance-coloured surfaces. Cart links and FAQ action have button styling and hover/press feedback. Footer includes the supplied address and telephone. Buy now opens Cart and retains existing quantities.

Production build, coin geometry/return, intro, storefront quantity-retention and route checks pass. Browser verified rendered hero and Buy now retaining a quantity of two. Preview runs at http://127.0.0.1:5174/. Full legacy aggregate and physical mobile testing were not performed. Changes remain local.

## Round turtle coin revision

Restored a dark polished-grey circular coin with raised turtle detail and six shell openings cut through its thickness. Showcase lettering is black, and the blue edition reads Oeno. Hero motion gently oscillates over a ten-second cycle. Pointer and keyboard interaction pause that motion. Release waits two seconds, eases to the initial pose, then resumes automatic motion. Reduced motion disables automatic movement. FAQ scroll rotation remains independent. Browser checked the round coin and drag/return interaction. Build and targeted geometry/return checks pass. Model remains a reference-based interpretation.

## Full turtle openings and navbar handoff

Extended coin backing cutouts to the neck, leg details, eye/dots and lower curved detail. Removed filled accent studs and the rail that covered the lower opening. Ray-intersection checks verify the neck and accent openings pass through the coin backing. The turtle remains a modeled interpretation.

Replaced the generated legacy icon-dock navigation fallback with the same editorial navigation used by React. This removes the old navbar before React mounting, including any reveal triggered by the intro deadline. Existing wordmark reveal/glide and reduced-motion cleanup remain intact. Intro tests now assert that generated header markup contains the current navigation and no legacy dock items.

## Perfume atmosphere and WhatsApp query redesign

Generated a new dark charcoal, glass and fragrance-mist hero photograph at public/campaign/perfume-atmosphere-hero.png. It replaces the supplied ingredient image. Prompt requested a minimal perfume-brand composition with a calm dark center, smoky crystal glass at the edge and a trace of vapor. No bottle or lettering is embedded in the image.

The turtle shell has a lower profile and the neck now ends with a visible gap from the body detail. Shared coin openings and manual drag/idle behavior are preserved. The model is a reference-based interpretation rather than an exact scan.

About bottle images and buttons have transparent CSS backgrounds and no borders, allowing their outer fragrance-colour surfaces to continue behind them. Product titles are black, and the header SVG is black on light routes. The showcase count/progress row is removed. Its animation clock runs on an invisible element so automatic slide changes remain active.

The centered query dialog inherits ULKA's ivory surface, serif heading and restrained dark action. It stacks fields on phones, shows validation errors and explains that WhatsApp opens for review before sending. Submission preserves local query logging and redirects to https://wa.me/918688196884 with an encoded greeting, name, contact, topic, optional order reference and question. The previously supplied contact number was used. No message is sent automatically.

Validation completed with production build and TypeScript, geometry/return assertions, route/history/search checks, intro checks, and a new query test covering invalid fields, local persistence, destination and special-character encoding. The test intercepts navigation and sends no message. Browser verified centered desktop/mobile dialog, 390px document width with no overflow, transparent About images, black titles, black light-page logo, new hero and invisible running carousel timer. Impeccable's shot launcher could not launch its browser, so rendered verification used ECC browser screenshots. Full legacy aggregate and physical mobile devices were not tested. Changes remain local.

## Source-traced embedded turtle coin

Replaced the hand-drawn raised turtle and decorative rim meshes with a single extruded coin mesh. Six cutout contours were traced from the alpha silhouette of the supplied IMG_8676.PNG, preserving its shell pattern, curved feet, tail and open-ended neck. The six enclosed shell areas remain grey metal. Tiny alpha speckles were excluded and the traced contours were fitted with smooth cubic curves. All motif features, including the eye, dots and lower curve, cut completely through the coin. Both faces use the same polished grey material, and the back naturally shows the mirror image. A 0.003-unit bevel softens the walls without raised turtle relief. Existing 15% scale reduction, idle motion, drag and delayed return remain.

Source reference is retained as public/campaign/turtle-reference.png. scripts/trace-turtle.py regenerates src/turtle-contours.ts and a matching vector fallback from that image using OpenCV. The website loads the generated geometry data and has no OpenCV runtime dependency. The exact original gold lighting and texture are replaced with polished grey as requested. The web geometry includes enclosed metal sections following the source design and is intended for visual use, rather than a fabrication-ready connected stencil.

Validation includes finite geometry, a single body with no raised overlays, polished material, thickness bounds and ray tests at ten independent source-image positions covering shell, neck, feet, tail, eye, dots and curve. Every opening is checked from front and back, with retained metal checked separately. The existing two-second return, cancellation, resumption, reduced-motion and splash tests pass. Production build and TypeScript pass. ECC screenshots verified desktop and mobile rendering. No deployment was performed.

## Showcase typography, image arrows and route transition

VANILLA, OENO and CANDY now use self-hosted Audiowide, a reference-inspired futuristic font. It is a stylistic match rather than the unidentified exact typeface in the supplied sample. Each word scales to fit its length, with black uppercase lettering. Showcase arrows now sit 16px below the bottle wrapper on desktop and mobile.

Shared product cards have accessible previous/next controls for their bottle and box photos. Switching does not navigate; the main image still opens the product page. This applies wherever the shared cards render, including the homepage, catalogue, related products and wishlist. Box photos blend against the paper surface. The outer coin edge has a rounded elliptical rim with 32 radial and 256 circumferential segments, sharing the coin material and face thickness. The hollow turtle geometry and interaction are retained.

All internal route changes show a dark overlay with one short fragrance-description sentence from the existing product copy. The serif copy appears for 380ms and fades over 170ms, giving a 550ms transition. Initial loading keeps its existing brand intro. Same-page actions do not replay the transition. Rapid navigation cancels the previous timer, browser history is covered, Escape dismisses it, reduced motion skips it, and router disposal removes its DOM and timers. Main content exposes aria-busy while the overlay is active.

Validation: production build/TypeScript, geometry/front-back cutouts and return tests, route/history/search tests, existing intro and storefront checks, and a new focused route/photo test pass. The new test covers transition phases, rapid/history navigation, disposal, reduced motion, and bottle/box switching across all three cards. Browser verified desktop and 390px mobile typography, arrow positions, card switching, dark serif transition and rounded rim. Physical mobile hardware and the full legacy aggregate suite were not tested. Changes remain local.

## Autonomous coin motion release

Hero coin now completes a slow 24-second turn with eased speed, subtle horizontal/vertical floating and a small tilt. The phase loop returns to an equivalent pose at its boundary. Dragging pauses the automatic motion and follows pointer input with time-based quaternion damping. Release eases the final drag over 180ms, waits two seconds, returns position and orientation over 1.15 seconds, then resumes the automatic loop. The delayed return captures its starting quaternion when it actually begins, preserving continuity after the release ease. New drags cancel pending return/release tweens. Reduced motion retains direct interaction and disables automatic motion. FAQ scroll-driven rotation remains independent.

Validation includes the existing through-cut front/back geometry checks, idle float/full-turn loop/pause assertions and the late-start quaternion handoff. This release includes the accumulated approved local redesign changes since commit 698fb00.
# Address page and search refinement

- Added `/checkout/address` as a direct-entry page. The cart checkout action opens it; saved addresses and recipient details sit beside a compact selection summary. State, city and PIN precede separate flat/house, street and area fields. Existing combined addresses are retained for editing.
- Six-digit PIN lookup uses the Postal PIN Code API, with an eight-second timeout, cancellation, stale-response protection and editable manual fallback. It sends only the PIN. A postal block is used as city/town when available, otherwise the district; customers can correct it. Reference: https://www.postalpincode.in/Api-Details.
- Address persistence and sign-in remain browser-local. Drafts survive the sign-in handoff. The existing payment/review dialog remains the next step; live payment and database integrations are unchanged.
- Search reveals from the navbar control to a centered ivory panel in 420 ms. Native dialog focus/Escape behavior and reduced-motion preferences are retained.
- Wishlist now uses the generated perfume-glass atmosphere image; Cart uses the architectural interior image, with separate positioning and dark overlays.
- Verified desktop and 390px mobile rendering, centered search and live PIN autofill for 524101 (Andhra Pradesh / Gudur). Automated checks cover field order, legacy/saved addresses, separate-field persistence, guest sign-in draft retention, payment review, quantity preservation, stale lookups, manual fallback, route departure cancellation, empty bags and reduced-motion search. Production build and targeted existing route, bag, personal-page, photo-transition and WhatsApp checks pass.
- Physical mobile hardware and the full legacy aggregate suite were not retested. PIN locality data depends on a third-party service; manual entry stays available.

## Navigation, coin and address polish

- Replaced the three header links with an accessible native-dialog burger menu and a 480 ms reveal. Search, wishlist and bag use line icons with accessible names and a small bag count. Raise a query is inside the menu; the side tab is hidden. Menu links retain routing and native Escape/focus handling.
- Restored the confirmed clean Manrope lettering behind VANILLA, OENO and CANDY. Header ULKA prefers Helvetica Neue UltraLight / Helvetica Neue at weight 100, with Segoe UI Light and sans fallbacks. No licensed Helvetica font was available locally; an exact cross-platform match requires the webfont. Light-page wordmark stays black.
- Broadened and rounded the coin rim, lightened its polished grey material, and replaced the single-axis turn with smoothly blended multi-axis motion with randomized direction seeds each cycle. Manual drag, two-second delayed return, keyboard control and reduced motion remain supported. Shop now links to Collections.
- Unified the requested FAQ, Wishlist, Cart and address actions as text-only buttons. Cart's Continue exploring now has a button treatment.
- Put PIN beside State. Added local state/union-territory prefix suggestions after 300 ms, with keyboard selection and route/outside dismissal. Address validation uses a minimal floating alert and focuses the first invalid field.
- Page transitions hold for 1.5 seconds, then fade for 170 ms; the route mounts while covered. Reduced motion retains immediate navigation.
- Validation: production build/TypeScript; targeted geometry, drag return, route transitions, suggestions/debounce/keyboard, validation alert, saved addresses/PIN races/payment, personal pages, brand intro, bag and WhatsApp checks. Browser verified menu/query, state suggestions, alert, clean lettering, and 390px mobile icon header/coin without overflow. ECC browser connection was busy; the available browser was used for visual checks.
- Changes are local. No production deployment or physical-device testing in this pass.

## Reference wordmark, cinematic menu and mobile release

- Restored the supplied-reference-style vector ULKA lettering in the header, with black lettering on light pages. The logo is a vector interpretation of the reference, not a newly licensed font.
- GSAP scopes a 0.95-second downward clip reveal and a softly staggered menu entrance to a context, reverted on close, navigation, preference changes and disposal. Used cinematic-gsap-lenis-motion-system easing and choreography without adding global scroll behavior.
- State opens all 36 states/union territories on focus or click, before typing. Prefix filtering retains the 300 ms delay, keyboard navigation, clearing and manual PIN override behavior.
- Coin return now completes in two seconds total: 0.85-second pause plus 1.15-second eased return. Polished metal uses roughness 0.13, clearcoat and a broader 64-by-512-segment rounded rim. Hollow front/back design is retained.
- Mobile collection, wishlist and About bottle groups use three columns with no sideways scrolling. Compact cards retain names, prices, photo controls and stacked 44px shopping actions. Verified all three cards share the same top coordinate at 390px and stay within the viewport.
- Build/TypeScript and targeted menu GSAP cleanup/reduced motion, initial state list, filtering/keyboard, address/PIN/payment, routes, coin geometry/return, intro, transitions and personal-page checks pass. Browser verified initial dropdown, menu reveal, wordmark and mobile row. Physical mobile hardware and the full legacy aggregate were not retested.
