# Zetabytes Nepal

A modern SaaS management platform built for Nepali institutions — gyms, schools, and wellness studios. The platform includes four products: Shaurya Mobile, Shaurya School, Student Portal, and Zean Member App.

This is a pure React SPA built with Vite and TanStack Router. The static build outputs to `dist/` and can be deployed to any static web hosting (cPanel, Netlify, Vercel, etc.).

## Live Demo

Visit the application at the development URL or build and deploy the static files.

## Features

### Shaurya Mobile

- Member management (profiles, plans, renewals, family/corporate accounts)
- Biometric attendance (fingerprint, RFID, QR check-ins with real-time gates)
- Class & PT bookings (recurring schedules, waitlists, self-booking portal)
- Payments & POS (eSewa, Khalti, cards, invoices, in-club retail POS)
- Reports & Forecast (churn, retention, LTV, revenue forecasts)
- Staff & Payroll (rosters, PT commissions, attendance-linked payroll)

### Shaurya School

- Student information (admissions, sections, guardians, document vault)
- Attendance (class & subject attendance with parent SMS alerts)
- Exams & Grading (custom marking schemes, marksheets, GPAs)
- Fee Management (fee heads, discounts, gateways, auto-reminders)
- Parent Communication (parent app, homework, circulars, chat)
- Transport & Library (routes, GPS tracking, library issue/return, fines)

### Student Portal

- Branded web + mobile portal for students and parents
- Configured to your modules, scale and workflows

### Zean Member App

- Branded member app with digital passes
- Class bookings (see schedules, book classes, manage waitlists)
- Digital membership (digital pass, QR entry, profile management)
- Payments & Renewals (renew plans via eSewa, Khalti or card)
- Progress Tracking (attendance streaks, body metrics, PT logs)
- Notifications (renewal nudges, offers, class updates)
- Privacy First (members control what they share with your club)

## Tech Stack

- **React 19** with TanStack Router (file-based routing, auto code splitting)
- **TailwindCSS v4** — Styling with `tailwind-merge` for class joining
- **Vite** — Build tool and dev server
- **React Query** — Data fetching and caching (TanStack Query 5)
- **Framer Motion** — Animations and page transitions
- **Recharts** — Data visualization and charts
- **Sonner** — Toast notifications
- **lucide-react** — Icon set (500+ icons)
- **date-fns** — Date utilities
- **embla-carousel-react** — Carousel component

## Project Structure

```
src/
├── components/     # React components
│   ├── ui/         # UI primitives (Radix UI + custom)
│   └── zeta/       # Site-specific components (Header, Footer, Dashboard, etc.)
├── hooks/          # Custom React hooks (use-mobile)
├── lib/            # Utilities (site config, trial context, types)
├── routes/         # File-based routing (TanStack Router)
│   ├── index.tsx   # Home page (/)
│   ├── about-us.tsx
│   ├── products.tsx
│   ├── pricing.tsx
│   ├── contact.tsx
│   └── products.$slug.tsx  # Product detail pages
├── main.tsx        # Entry point with ProtectionLayer
└── router.tsx      # Router configuration
```

### Key Route Definitions

| Route             | Path              | Description                                  |
| ----------------- | ----------------- | -------------------------------------------- |
| `/`               | `/`               | Home page with hero, stats, product overview |
| `/about-us`       | `/about-us`       | About page with story, mission, values       |
| `/products`       | `/products`       | Products listing with blurbs                 |
| `/products/$slug` | `/products/:slug` | Product detail pages                         |
| `/pricing`        | `/pricing`        | Pricing plans (monthly/yearly)               |
| `/contact`        | `/contact`        | Contact form with WhatsApp integration       |

## Available Scripts

| Script      | Description                                         |
| ----------- | --------------------------------------------------- |
| `dev`       | Start development server at `http://localhost:8080` |
| `build`     | Build production static bundle to `dist/`           |
| `build:dev` | Build development mode                              |
| `preview`   | Preview production build at `http://localhost:8080` |
| `lint`      | Run ESLint                                          |
| `format`    | Format with Prettier                                |

## Deployment

The app is a pure React SPA. Run `npm run build` to generate a static bundle in `dist/`. This can be deployed to any static hosting service.

**For cPanel deployment:**

1. Run `npm run build`
2. Upload the `dist/` contents to `public_html/` on your cPanel
3. Ensure `.htaccess` is also in `public_html/` (already included in the project)

The Vite config is set up for static hosting with `outDir: "dist"` and `sourcemap: false`.

## License

Proprietary — Zetabytes Nepal Pvt. Ltd. All rights reserved.

## Contact

- **Phone:** +977 971-6801616
- **Email:** info@zeansoftware.com
- **Address:** Chabahil-07, Kathmandu, Nepal
- **Website:** https://zeansoftware.com
