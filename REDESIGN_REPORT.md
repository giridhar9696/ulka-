# ULKA approved redesign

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
