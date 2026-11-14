# Lumina Skin Studio

Build a high-converting, luxury medical-aesthetic dermatology landing page and interactive session booking prototype for **Lumina Skin & Aesthetic Studio**, led by **Dr. Kavya Nair, MD, FAAD (Board-Certified Dermatologist)**.

### Strict Photography & Visual Fidelity Requirement
- **Use Real Photography / Natural Clinical Imagery:** Use real, authentic photography (e.g., editorial portraiture from Unsplash for Dr. Kavya Nair, authentic clinic interiors, real dermatology devices, and genuine skin textures with natural pores and lighting).
- **NO artificial, plastic, or glossy AI-looking skin:** All imagery must look like genuine, high-end editorial clinical photography, maintaining clinical credibility for a board-certified dermatologist.

### Core Enhancements & Selected Features
- **Clinical Results Showcase:** Interactive Before & After comparison slider with authentic skin textures and clinical notes (procedure, timeline, natural conservative outcome).
- **Header & CTA Flow:** Smooth-scroll to `#book-session` on desktop; opens a smooth slide-over / bottom sheet booking drawer on mobile.
- **Calendar Invite (.ics):** Post-booking confirmation screen includes a 1-click "Add to Calendar (.ics)" download button alongside Reference ID `#LUM-8492`, treatment details, date/time, and clinic address (`142 Mercer St, SoHo, NY`).

### 1. Core Goal & Technical Stack
- **Frontend-only prototype:** Use clean React local state (`useState`/Context) and realistic mock data (no backend/database required).
- **Single Conversion Goal:** Every primary CTA must trigger or scroll smoothly to the interactive **Session Booking System**. Eliminate distracting multi-page navigation links (no Blog, Careers, or external clutter).
- **Tech Stack:** React, TypeScript, Tailwind CSS, `shadcn/ui` (Sheet/Dialog, Calendar, Tabs, Accordion, Badge, Input), `lucide-react` icons, and `framer-motion` for crisp, subtle transitions.

### 2. Visual Identity, Palette & Spacing
- **Theme (Dark & Warm Neutral Luxury):** Deep Obsidian/Charcoal primary canvas (`#121212`), Elevated Slate/Espresso surface cards (`#1C1B1A`), Warm Stone borders (`#2E2C2A`), Crisp Alabaster primary text (`#F5F2EB`), Muted Warm Gray secondary text (`#A39E93`), and Brushed Champagne Gold primary CTAs (`#C9A47C` with `#121212` dark text for high contrast).
- **Typography:** Editorial serif (`Cormorant Garamond` or `Playfair Display`) for headings paired with a clean geometric sans-serif (`Plus Jakarta Sans` or `Inter`) for pricing, UI controls, and scheduling widgets.
- **Clean Spacing & Layout Rhythm:** Enforce generous vertical breathing room (`py-20` to `py-28` on desktop, `py-14` on mobile), clean grid alignment (`max-w-6xl` or `max-w-7xl` container), and uncluttered card padding (`p-6` to `p-8`) so high-ticket medical services feel calm, authoritative, and unhurried.

### 3. Responsive Breakpoints (Mobile, Tablet & Laptop)
- **Laptop (`lg:` 1024px+):** 12-column asymmetric hero layout, 2x2 treatment grid, and a side-by-side split-panel scheduling workstation (calendar + slots on the left, live booking summary & patient form on the right).
- **Tablet (`md:` 768px–1023px):** 2-column treatment and testimonial grids with balanced touch targets and collapsible summary drawer.
- **Mobile (`<768px`):** Single-column stacked layout, 44px+ minimum touch targets for all date/time pills, and a persistent **sticky bottom booking bar** displaying next available slot + a high-contrast **"Book Session"** button.

### 4. Page Sections & Content Architecture

1. **Minimalist Sticky Header:**
   - Left: **LUMINA** clinic wordmark + subtle `Dr. Kavya Nair, MD, FAAD` tag.
   - Right: Verified rating pill (`4.9 ★ • 320+ Verified Patients`) + clear primary CTA button (**"Book Appointment"**).
   - Responsive behavior: scrolls to `#book-session` on desktop; triggers booking sheet/drawer on mobile.

2. **Hero Section (Above the Fold):**
   - Eyebrow badge: `FDA-Cleared Technology • SoHo, New York`
   - Headline: *"Evidence-Based Aesthetic Dermatology for Natural, Undetectable Results."*
   - Subheadline: *"1-on-1 clinical consultations and precision aesthetic treatments led personally by Dr. Kavya Nair, MD (11+ Years Experience)."*
   - Clear Primary CTA: **"Reserve Your Session"** + Secondary ghost button **"View Treatment Pricing"**.
   - Right visual: Authentic editorial clinical doctor portrait with floating credibility badges (`Board-Certified Dermatologist` • `Zero-Salesperson Guarantee`).

3. **Transparent Treatment & Pricing Menu (USD):**
   - Filterable tabs: *All Treatments*, *Consultations*, *Glow & Laser*, *Injectables*.
   - Clean, scannable cards with explicit USD pricing, session duration, downtime tag, and a **"Select & Schedule"** button that pre-loads that exact treatment into the booking system:
     1. **Comprehensive Skin Analysis & 3D VISIA Consultation** — **$150** | `45 Mins` | `Zero Downtime` *(Fee credited toward any procedure)*
     2. **Glass-Skin Platinum HydraFacial & Medical LED Therapy** — **$275** | `60 Mins` | `Zero Downtime`
     3. **PicoSure Laser Toning (Melasma & Pigmentation)** — **$450** | `45 Mins` | `Zero Downtime`
     4. **Precision Micro-Botox & Subtle Facial Contouring** — **$550** | `45 Mins` | `Minimal Downtime`

4. **Clinical Results Showcase (Interactive Before & After):**
   - Interactive split-handle slider showing natural, subtle clinical improvement with realistic skin textures.
   - Clinical notes: procedure, sessions, timeline, and anatomical context.

5. **Trust, Credibility & Verified Testimonials Section:**
   - **Clinical Authority Strip:** Badges for *AAD Fellow (FAAD)*, *FDA-Cleared Devices*, *100% Physician-Led Procedures*, and *Sterile Clinical Protocol*.
   - **Doctor Credibility Card:** Concise bio of Dr. Kavya Nair, MD, FAAD, emphasizing conservative, anatomy-first aesthetics over aggressive upselling.
   - **Verified Patient Testimonials Grid (3 Cards):** Realistic, specific patient reviews highlighting natural outcomes, transparent USD pricing, and zero pressure—each tagged with *Verified Patient*, treatment received, and star rating.

6. **Functional Session Scheduling System (`#book-session`):**
   - **Design Principle:** SaaS-grade medical booking application with clean stone borders, tabular numbers, live slot counters, and instant state updates.
   - **Step 1 — Service Selector:** Dropdown or radio list showing treatment name, duration, and price (pre-selected if clicked from treatment menu).
   - **Step 2 — Interactive Date & Live Time-Slot Matrix:**
     - Interactive calendar (disabling past dates and Sundays).
     - Slot pills grouped by Morning, Afternoon, Evening with Available, Selected, and Booked states.
   - **Step 3 — Patient Contact & Email Capture Form:**
     - Inputs for Full Name, Email, Mobile Number, and Primary Skin Concern.
     - Reassurance microcopy: *"No advance payment required • Instant email & SMS confirmation • Free rescheduling up to 24 hrs."*
     - CTA: **"Confirm Appointment — [Selected Price]"**.
   - **Instant Confirmation State:** Structured receipt with Reference ID `#LUM-8492`, treatment details, date/time, address `142 Mercer St, SoHo, NY`, 1-click **"Add to Calendar (.ics)"** export, and *"Book Another Session"* reset button.

7. **Objection-Removal FAQ & Minimal Footer:**
   - Accordion answering 4 core patient concerns.
   - Minimal dark footer with clinic address, hours, direct contact, and copyright.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f8f7b077-c351-432e-858f-a1bcf319f916).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
