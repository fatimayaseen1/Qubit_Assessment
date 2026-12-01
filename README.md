# Glowdesk ✨

**The all-in-one workspace for makeup & beauty brands.** Manage products, shades, stock and sales from one dashboard.

This repository contains both parts of the technical assessment in a single Next.js app:

| Task | Route | What it is |
|---|---|---|
| **1 · SaaS landing page** | `/` | Marketing site for Glowdesk |
| **2 · Admin dashboard** | `/dashboard` | The product itself, behind a role-based login |

🔗 **Live demo:** _add your Vercel URL here_
🔑 **Try it:** open `/login` and click **Continue as Admin** or **Continue as Member**. No password needed.

---

## Features

### Task 1: Landing page (`/`)

- **Navbar.** Turns to frosted glass on scroll, highlights the section in view, and opens a full-screen menu on mobile.
- **Hero.** Serif headline with a gradient word, two calls to action, and social proof.
- **Product preview.** A dashboard mockup that tilts in 3D and straightens as you scroll, with floating alert cards.
- **Features.** Six cards with icons in a mixed-size grid. Some cards show small visuals (shade swatches, stock bars, sales bars) that animate on hover.
- **How It Works.** Three numbered steps on a dark section, joined by a glowing line.
- **Pricing.** Three plans with a monthly/yearly switch. The yearly discount is 20%, and prices animate when you switch.
- **Testimonials.** Two rows of cards that scroll automatically in opposite directions and pause on hover.
- **FAQ.** An accessible accordion beside a contact card that stays in place.
- **Final call to action and footer.** A gradient panel, then the footer with link columns, a working newsletter form and social icons.

### Task 2: Admin dashboard (`/dashboard`)

- **Login and roles.** Accounts are checked on the server against environment variables. The session is a signed, HttpOnly cookie, and routes are protected before the page renders (`proxy.ts`).
- **Sidebar navigation.** Changes by role, collapses to icons (and remembers it), and becomes a slide-out drawer on mobile.
- **Top bar.** ⌘K quick search, a notifications menu with unread count, and a user menu.
- **Overview.**
  - A date range filter (7D, 30D or 12M) that updates every number on the page.
  - Four statistics cards, each with a sparkline and the change from the previous period.
  - A **revenue chart** comparing this period with the last, with a hover tooltip, a legend and a table view. Admins can export it as CSV.
  - Sales by channel, recent orders and top shades.
- **User management** (admin only).
  - Search, plus filters for role, status and store.
  - Sortable columns and pagination.
  - **Add, edit and delete** in accessible dialogs, with validation (including duplicate emails).
  - Bulk delete, and a card layout on mobile.
- **Profile.** Edit your name (saved through the API), phone, location and bio. Unsaved changes are detected, and a card shows what your role can and can't do.
- **Settings.**
  - Notification switches and a digest setting.
  - Security: change password with a strength meter, a two-factor toggle and active sessions.
  - Preferences: currency, time zone and date format, a compact sidebar, and reset demo data.

### Roles

| | Admin | Member |
|---|---|---|
| Overview | Brand-wide statistics, sales by channel, CSV export | Their store (Paris Flagship), monthly goal, read-only |
| User management | ✅ Full access | 🚫 Hidden from the sidebar and blocked by the server |
| Profile and settings | ✅ | ✅ (no team-activity alerts) |

A member who types `/dashboard/users` is sent back to `/dashboard` and shown an "Admins only" notice.

---

## Tech stack

- **Next.js 16** (App Router, Turbopack, `cacheComponents`) and **React 19**
- **TypeScript**
- **Tailwind CSS v4** (design tokens set in CSS with `@theme`)
- **Framer Motion** for animation, **Recharts** for charts, **lucide-react** for icons

---

## Getting started

```bash
git clone <repo-url>
cd Qubit_Assessment
npm install
cp .env.example .env    # then fill in the values (see below)
npm run dev             # http://localhost:3000
```

Other scripts:

```bash
npm run build && npm start   # production build
npm run lint                 # ESLint
```

### Environment variables

All values are read **on the server only**. None use the `NEXT_PUBLIC_` prefix, so they never reach the browser.

| Variable | Required | Description |
|---|---|---|
| `SESSION_SECRET` | ✅ | Signs the session cookie. At least 32 characters. Generate one with `openssl rand -base64 32` |
| `ADMIN_NAME` | | Display name for the admin account |
| `ADMIN_EMAIL` | ✅ | Admin sign-in email |
| `ADMIN_PASSWORD` | ✅ | Admin password |
| `USER_NAME` | | Display name for the member account |
| `USER_EMAIL` | ✅ | Member sign-in email |
| `USER_PASSWORD` | ✅ | Member password |
| `DEMO_LOGIN` | | `true` shows one-click "Continue as Admin / Member" buttons on `/login` |

> Restart `npm run dev` after editing `.env`. On Vercel, add the same keys under **Settings → Environment Variables**, then redeploy.

---

## Project structure

```
src/
├── app/
│   ├── page.tsx                  # Landing page (Task 1)
│   ├── login/                    # Login page
│   ├── dashboard/                # Dashboard (Task 2): overview, users, profile, settings
│   ├── api/auth/                 # login · logout · session (GET / PATCH)
│   ├── not-found.tsx             # Branded 404
│   └── globals.css               # Design tokens (colours, fonts, shadows, animations)
├── components/
│   ├── ui/                       # Reusable parts: Button, Card, Badge, Input, Select, Modal, Switch, Toast…
│   ├── landing/                  # One component per landing section
│   ├── auth/                     # AuthProvider (useAuth), LoginForm
│   └── dashboard/                # Shell (Sidebar, Topbar) + overview / users / profile / settings
├── config/                       # Dashboard navigation (with roles), chart colours
├── data/                         # Mock data: landing copy, analytics, users, notifications
├── hooks/                        # useUsers (mock API), useLocalStorage, useClickOutside
├── lib/                          # session signing, auth client, server-only env access, utils
└── proxy.ts                      # Route protection (Next 16's name for middleware)
```

---

## Architecture notes

**Authentication.** `POST /api/auth/login` compares the submitted details with the accounts in `.env`, using a constant-time comparison. On success it sets a **signed (HMAC-SHA256), HttpOnly** cookie. `proxy.ts` checks the signature on every `/dashboard/*` request, so a missing, expired or edited cookie is redirected to `/login`. Changing the role inside the cookie breaks the signature.

**Mock data and API.** The brief allows dummy data, so there's no database:
- Analytics data is generated from a fixed seed, so the numbers are the same every time the page loads.
- Users are stored in `localStorage` through `useUsers()`. It behaves like an API: each call is async, waits briefly, validates the input (for example, rejecting duplicate emails) and returns `{ ok, error }`.
- To switch to a real backend, only the bodies of the four functions in `src/hooks/useUsers.ts` need to change.

**Role-based UI.** Navigation is configured in `src/config/dashboard.ts` with an optional `roles` field. The sidebar, quick search and user menu all read from it. Admin-only routes are listed once in `ADMIN_ONLY_ROUTES` and enforced by the proxy.

---

## Design decisions

- **Original visual identity.** A blush, plum and champagne palette with Playfair Display for headings and Inter for body text, aimed at a beauty audience rather than a generic SaaS template. Copy and visuals speak in shades and finishes, for example "This shade is out of stock" on the 404 page.
- **One design system for both tasks.** The landing page's dashboard mockup previews the real dashboard, and both use the same tokens and components.
- **Motion with restraint.** Reveal-on-scroll, a 3D scroll tilt, spring-animated highlights and hover lifts. All motion turns off for visitors who set `prefers-reduced-motion`.
- **Charts built for clarity.**
  - Chart colours were checked for contrast and colourblind safety.
  - Lines are 2px with a hairline grid and round y-axis steps.
  - Every chart has a legend and a hover tooltip, and the revenue chart also has a table view.
- **Accessibility.**
  - Semantic headings and landmarks.
  - Dialogs close on Escape, keep keyboard focus inside while open, and return it when closed.
  - Switches, tabs and filters expose their state to screen readers.
  - Visible focus outlines.
  - Status is never shown by colour alone: icons and labels always accompany it.
- **Responsive.** Tested at 360, 390, 768, 1024 and 1440px with no sideways scrolling. On mobile, tables become cards or compact layouts and dialogs open as bottom sheets.

## Known limitations

- Users, profile details and settings are saved in the **browser** (`localStorage`), so each visitor sees their own copy of the demo data. **Settings → Preferences → Reset demo data** restores the originals.
- The change-password form validates input but doesn't change sign-in passwords, because those come from environment variables. The page says so.
