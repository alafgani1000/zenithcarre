# ZenithCare Prime Clinic

A modern, luxury medical clinic website built with React, TanStack Start, and Tailwind CSS. Designed with a "Warm Clinical Luxury" aesthetic that balances clinical professionalism with approachable warmth.

---

## 🚀 Getting Started

Thank you for purchasing ZenithCare Prime! This package includes two versions:
1. **React Version** (Root folder): Built with TanStack Start, Tailwind v4, and Vite.
2. **HTML Version** (`html-template` folder): Pure HTML/CSS built with Vite and Handlebars.

If you just want to use the ready-to-use HTML files without Node.js, look for the `html-template/dist` folder (or run `npm run build` inside `html-template` to generate it).

**For full documentation**, please open `documentation/index.html` in your browser.

**Support:**
For questions, bugs, or installation help, contact: **alafganigani@gmail.com**.

---

## Overview

ZenithCare Prime is a full-featured clinic website providing patients with service discovery, doctor profiles, online appointment booking, health articles, and contact information. The design language uses deep teal, warm amber, and soft mint tones to create an atmosphere of trust, cleanliness, and comfort.

---

## Features

### Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | **Homepage** — Hero section, featured services, doctor highlights, testimonials, blog preview, and CTA |
| `/services` | **Services Directory** — Filterable cards for all clinic services with pricing and duration |
| `/doctors` | **Doctor Directory** — Searchable/filterable list of all board-certified physicians |
| `/doctors/:id` | **Doctor Detail** — Individual doctor profile with bio, education, schedule, and reviews tabs |
| `/booking` | **Appointment Booking** — Multi-step wizard (Service → Schedule → Patient → Confirm → Done) |
| `/blog` | **Health Blog** — Article archive with category filtering and search |
| `/contact` | **Contact & FAQ** — Contact form, clinic info, and accordion FAQ section |

### Key UI Components

- **Responsive Navbar** — Glass-morphism navigation with mobile hamburger menu
- **PageHero** — Reusable hero banner component used across inner pages
- **Footer** — Multi-column footer with links, contact info, and social placeholders
- **Booking Wizard** — 5-step appointment flow with state management
- **Doctor Cards** — Filterable by category (General, Specialist, Dental)
- **Service Cards** — Category-filtered with Lucide icons, duration, and pricing
- **Testimonial Carousel** — Patient reviews with star ratings
- **FAQ Accordion** — Expandable question/answer sections
- **Blog Grid** — Category-filtered article cards with images and read time
- **Dark Mode Switch** — Integrated in navbar to toggle theme instantly (stored in localStorage)
- **Patient Login Modal** — Interactive portal login dialog with password view toggle and toast notifications
- **WhatsApp Chat Button** — Global floating customer support widget with status ping animation

---

## Design System

### Color Palette

| Token | Role | Hex |
|-------|------|-----|
| Primary Teal | Brand / CTAs | `#1A6B5A` |
| Amber | Accents / Highlights | `#F4A826` |
| Mint | Soft backgrounds | `#E8F4F0` |
| Navy | Text / Headings | `#1C2B36` |
| Off-white | Page background | `#FAFBF9` |

### Typography

- **Display / Headings**: Playfair Display (serif, elegant, editorial feel)
- **Body / UI**: DM Sans (clean, modern, highly readable)
- **Monospace**: JetBrains Mono (for technical/code elements)

### Custom Utilities

- `.glass` — Frosted glass backdrop-filter panels
- `.mesh-hero` — Multi-layer radial gradient hero background
- `.soft-shadow` — Elevated card shadows with teal tint
- `.grain` — Subtle noise texture overlay

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) (v1) — Full-stack React with SSR |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4 + `tw-animate-css` |
| UI Components | shadcn/ui + Radix UI primitives |
| State Management | React `useState` / `useEffect` (client-side booking flow) |
| Data | Static mock data (`src/lib/clinic-data.ts`) |
| Icons | Lucide React |
| Fonts | Google Fonts (Playfair Display, DM Sans, JetBrains Mono) |
| Runtime | Vercel (via TanStack Start / Nitro) |

---

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── layout/           # Navbar, Footer, PageHero
│   │   └── ui/                 # shadcn/ui components (Button, Card, Dialog, Tabs, etc.)
│   ├── hooks/
│   │   └── use-mobile.tsx      # Responsive breakpoint hook
│   ├── lib/
│   │   ├── clinic-data.ts      # All mock data (services, doctors, posts, testimonials, stats)
│   │   ├── utils.ts            # cn() utility (clsx + tailwind-merge)
│   │   ├── error-capture.ts    # Error handling helpers
│   │   └── error-page.ts       # Error page templates
│   ├── routes/                 # TanStack file-based routing
│   │   ├── __root.tsx          # Root layout (fonts, providers, shell)
│   │   ├── index.tsx           # Homepage
│   │   ├── services.tsx        # Services listing
│   │   ├── booking.tsx         # Booking wizard
│   │   ├── blog.tsx            # Blog archive
│   │   ├── contact.tsx         # Contact + FAQ
│   │   └── doctors/
│   │       ├── index.tsx       # Doctor directory
│   │       └── $id.tsx         # Doctor detail page
│   ├── router.tsx              # Router configuration
│   ├── server.ts               # Server entry
│   ├── start.ts                # Start instance configuration
│   └── styles.css              # Global styles, CSS variables, design tokens
├── .prettierrc / .prettierignore
├── components.json             # shadcn/ui configuration
├── vite.config.ts              # Vite + TanStack Router plugin
└── package.json
```

---

## Data Architecture

All content is currently served from static mock data in `src/lib/clinic-data.ts`:

- **8 Services** — Cardiology, Neurology, Orthopedics, Internal Medicine, Dental, Pediatrics, Ophthalmology, Mental Health
- **6 Doctors** — Mix of specialists and general practitioners with full profiles
- **6 Blog Posts** — Health articles across categories
- **3 Testimonials** — Patient reviews with photos
- **4 Stats** — Clinic metrics for homepage counter

> To connect to a real backend, replace the static imports with `createServerFn` calls or fetch from an API.

---

## Available Scripts

```bash
# Development server
bun dev

# Production build
bun build

# Development build
bun build:dev

# Preview production build locally
bun preview

# Linting
bun lint

# Code formatting
bun format
```

---

## Key Dependencies

```
@tanstack/react-start     # Full-stack React framework
@tanstack/react-router    # Type-safe file-based routing
@tanstack/react-query     # Server state management
tailwindcss               # Utility-first CSS framework
@radix-ui/*               # Headless UI primitives
shadcn/ui                 # Component collection
lucide-react              # Icon library
react-hook-form           # Form handling
zod                       # Schema validation
sonner                    # Toast notifications
```

---

## Browser Support

- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

---

## Notes

- This is a **frontend-only build** — all data is static/mock. No backend API or database is connected.
- The booking form collects patient details client-side but does not persist or submit them anywhere.
- Dark mode is fully implemented with a toggle in the navbar.
- Images use Unsplash URLs; replace with actual clinic photography for production.

---

## License

Private — ZenithCare Prime Clinic project.
