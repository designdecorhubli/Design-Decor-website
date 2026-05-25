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
