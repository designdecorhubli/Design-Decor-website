# Design Decor — Product Requirements Document

## Original Problem Statement
Build a premium homepage for "Design Decor" (Bengaluru interior design studio) where the **Interactive Design Experience** is featured prominently, directly under the Hero. Two large premium configurators (Modular Kitchen + Bedroom Wardrobe) let users live-customize colors, finishes and styles in real time. Save designs, submit to Design Decor, Before/After compare, post-interaction Lead Capture popup, WhatsApp Quick Connect.

Section order required:
1. Hero
2. Interactive Design Space
3. Services
4. Portfolio
5. Process
6. Testimonials
7. FAQ
8. Contact

## User Choices (verbatim)
- Codebase: build new from scratch
- Visualization: SVG-based illustrated mockups (live recoloring)
- Lead routing: store in DB + WhatsApp click-to-chat
- WhatsApp number: +91 97390 50448
- Aesthetic: warm minimal + luxe dark (hybrid)

## Architecture
- **Frontend**: React 19 + Tailwind, Cormorant Garamond (headings) + Outfit (body), lucide-react icons. Single-page experience at `/`.
- **Backend**: FastAPI + Motor + MongoDB. All routes under `/api`.
- **Database**: `db.leads`, `db.designs`, `db.contacts`, `db.status_checks`.
- **Integrations**: WhatsApp click-to-chat (wa.me deep link, no API). No 3rd-party LLM/payment integrations.

### Backend Endpoints
- `GET /api/` welcome
- `POST /api/leads` / `GET /api/leads` — lead capture (name, phone, project_type, budget_range, design_snapshot)
- `POST /api/designs` / `GET /api/designs` — saved designs (kitchen | wardrobe)
- `POST /api/contact` — contact form
- `POST /api/status` / `GET /api/status` — status check (regression)

### Frontend Components
- `Header`, `Hero`, `Configurator` (with `KitchenMockup`, `WardrobeMockup`, `LeadCaptureModal`), `Services`, `Portfolio`, `Process`, `Testimonials`, `FAQ`, `Contact`, `FloatingWhatsApp`
- Design data tokens in `src/data/designOptions.js` (presets, swatches, project types, budget ranges, WhatsApp number)

## Personas
1. **Aspiring homeowner (28–45)** — newly bought 2–3 BHK apartment, wants to visualize finishes before booking a consultation.
2. **Design-conscious renovator** — replacing kitchen or wardrobe only; wants comparison tools and budget transparency.
3. **Architect / decision-maker spouse** — uses Save Design + Submit to share specific finish choices with the studio.

## Core Requirements (static)
- Live SVG configurator with recolor on every swatch change (no page reload)
- 6 kitchen + 5 wardrobe preset styles
- All required kitchen options (cabinet/countertop/backsplash/wall/handle/wood/finish)
- All required wardrobe options (laminate/door-style/glass/wood/handle/wall)
- Compare Before vs After (slider over baseline preset)
- Save Design (localStorage + `/api/designs`)
- Submit Design → Lead Capture modal
- Auto Lead Capture after meaningful interaction (6 changes)
- WhatsApp Quick Connect everywhere (header, modal, contact, floating button)
- Premium typography (Cormorant Garamond + Outfit), no Inter, no purple gradients
- All interactive elements carry `data-testid`

## What's Been Implemented (2026-05-25)
- ✅ Full backend with `/api/leads`, `/api/designs`, `/api/contact` (+ regression status) — 14/14 tests PASS
- ✅ Complete homepage with all 8 sections in correct order — 21/21 frontend tests PASS
- ✅ Live kitchen & wardrobe SVG configurators (recoloring, preset chips, finish pills)
- ✅ Before/After comparison slider against baseline preset
- ✅ Save Design (localStorage + API persistence)
- ✅ Lead Capture modal with WhatsApp quick connect to +919739050448
- ✅ Floating WhatsApp button, header WhatsApp CTA, contact-section WhatsApp link
- ✅ FAQ accordion, Services bento grid, Portfolio asymmetric grid, Process timeline, Testimonials, Contact form
- ✅ Warm-minimal × luxe-dark aesthetic with brass (#B8996F) accent throughout

### Iteration 5 (2026-05-25) — Refined 3D SVG with procedural textures
- ✅ Reverted to the 3D isometric SVG configurator (user feedback: the photo "slideshow" felt static; the SVG version is interactive). Scrapped the photo-overlay polygon attempt and the preset-photos gallery.
- ✅ Upgraded the SVG to look photographic, not "drawn":
  - **Procedural wood grain** via `feTurbulence` + `feColorMatrix` — tints to whatever wood swatch is selected (Natural Oak, Walnut, Smoked Ash, Honey Teak).
  - **Procedural marble veining** via a multi-stop SVG `<pattern>` with three flowing stroke layers — tints to the countertop swatch (Carrara, Calacatta Gold, Quartz Grey, Black Granite, Warm Terrazzo).
  - **Subway-tile mortar pattern** on the backsplash — staggered grout joints with the tile colour applied.
  - **Brushed-brass gradient** on every handle, faucet, pendant — recolours instantly when the handle swatch changes.
  - **Pendant light halos** + **volumetric window light cone** + **floor sheen** + **ground contact shadow** + **vignette** + a fine **film-grain overlay** (`feTurbulence` fractalNoise at α 0.08) — together this lifts the visual from "2D drawing" to "rendered photograph".
  - **Ambient-occlusion drop shadows** on cabinets, countertop, wood island and wardrobe.
- ✅ Every swatch change is instantly visible across every relevant surface (verified live: pick Dark Luxury → all 11 brass handles became satin nickel in the same render when Satin Nickel was tapped).
- ✅ Wardrobe SVG matches: laminate face uses both a clean gradient AND a procedural wood-grain overlay so walnut / oak / teak laminates look natural; black / grey laminates stay clean.
- ✅ Compact material strip stays under the canvas so customers see exactly what they've picked.
- ✅ Test-ids preserved → frontend test suite + backend regression remain valid.

### Iteration 4 (2026-05-25) — Photo-realistic preset gallery
- ✅ **Rebuilt the configurator on a "preset = real photograph" model**, scrapping the unreliable polygon overlay approach (which painted blobs over arbitrary photo regions).
- Each of the 6 kitchen presets and 5 wardrobe presets now has its own verified-good Unsplash/Pexels photograph (e.g. Modern White Luxury → Pexels 2724749, Walnut Contemporary → Unsplash 1556910103, Matte Grey Premium → Pexels 3214064, Beige Minimal → Unsplash 1565538810643, Dark Luxury → Pexels 2089696, Scandinavian Light → Unsplash 1556910096; wardrobes use Unsplash 1558997519 + Pexels 7535012 + Pexels 271624 with CSS-filter variation across presets).
- Clicking a preset smoothly crossfades between real photographs.
- Per-preset CSS `filter` adds tonal differentiation (saturate / brightness / contrast / sepia).
- Individual swatch changes now update a **prominent Material Spec Sheet** overlay on the photo (7 chips for kitchen, 6 for wardrobe) — Cabinet, Countertop, Backsplash, Wall, Handle, Wood, Finish each with a color square + named material.
- The displayed photo is "sticky" — once you pick a preset, fine-tuning individual swatches won't snap to a different photo. The user explicitly fine-tunes a starting style.
- `KitchenMockup` / `WardrobeMockup` now accept an `activePresetId` prop. The Before/After compare passes preset IDs for both baseline & current.

### Iteration 3 (2026-05-25)
- ✅ Replaced **portfolio photos** with practical Indian apartment imagery (compact 2BHK kitchen, family living room, modest bedroom, 1BHK studio, 3BHK apartment) — Pexels 6585627 / 1599791 / 6480198 / 271624 / 6585766. Section copy updated to *"Real homes, practical craft."*
- ✅ **Photo-realistic configurator** — replaced illustrated SVG with photo + SVG-overlay system:
  - Kitchen base: real photograph (Unsplash 1556910096) — white modular kitchen with subway tile + granite
  - Wardrobe base: real photograph (Pexels 7535012) — built-in wardrobe with hanging clothes + mirrors
  - SVG polygons overlay the cabinet / countertop / backsplash / wall / laminate / glass / wood regions on top of the photograph using `mix-blend-mode: multiply` — the photo's natural lighting, shadows and texture pass through while the chosen swatch tints each surface
  - Adaptive blend opacity per luminance (`pickBlend`) so light pastels and dark espressos both look real
  - Brass-gradient hardware overlays + gloss highlight for matte/gloss finish
  - Floating "Material chips" overlay on the photo confirms what is applied (Cabinet · Carrara White, Counter · Carrara Marble, etc.)
  - 3D parallax wrapper removed (would distort the flat photograph)
- ✅ Header tag now reads **"Live Photo Preview"** with pulsing dot
- ✅ Backend 14/14 + Frontend 13/13 tests PASS, zero console errors

### Iteration 2 (2026-05-25)
- ✅ Re-located studio identity from "Bengaluru" to **Hubballi** across header, hero, FAQ, process, contact, portfolio (Vidyanagar/Gokul Road/Keshwapur/Navanagar Hubballi + Dharwad), testimonials and meta description.
- ✅ Configurator upgraded from flat 2D to **modern 3D / isometric**:
  - Axonometric room shell (back wall + two side walls + perspective floor)
  - Cabinet/countertop/wood/wardrobe with depth (top, side faces, plinth, returns)
  - Volumetric window light cones falling onto countertop & wardrobe
  - Pendant lamps with radial glow halos; brass material gradients on hardware
  - Marble vein pattern on countertop; tile mortar on backsplash with staggered rows
  - Floor reflection, plank perspective lines, contact shadow under units
  - Soft inner vignette + ambient radial light from above
  - **Parallax tilt** on cursor move (`ParallaxStage` component, 5° max) gives true 3D feel
  - "3D Live Preview" pulsing badge top-left of canvas
  - Canvas frame upgraded with layered gradient + heavy drop shadow ("floating stage")

## Prioritized Backlog
### P1 (next iteration)
- Lead admin dashboard at `/admin/leads` (basic auth, list + export CSV)
- Add 3D walkthrough teaser video on configurator card
- Persist saved designs server-side per anonymous/session id (currently localStorage only)

### P2
- Pinch-to-zoom on SVG canvas for fine inspection
- Share-design via shareable URL (encode config in query string)
- Add "Pricing Estimator" using current swatch selections
- Replace Pexels portfolio shots with real Design Decor projects
- Add multilingual support (English + Kannada + Hindi)
- A/B test the auto-popup trigger threshold (currently 6 changes)

### P3 / Future
- Real-time chat widget in addition to WhatsApp
- Customer login + project tracker
- AR view (WebXR) of the configured kitchen/wardrobe

## Next Action Items
- Decide on email notification provider (SendGrid / Resend) for lead alerts
- Provide real portfolio imagery + studio address confirmation
- Optional UX polish recommendations from testing agent (non-blocking, listed in `/app/test_reports/iteration_2.json`):
  - Add `faq-item-{i}-body` data-testid to FAQ answer wrappers
  - Add spaces before `<br/>` in hero heading for cleaner programmatic text matching
  - Unify lead WhatsApp button selector across pre/post submit states
