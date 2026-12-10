# Takona Agrovista Limited — interface brief for Claude

You are reviewing the interface of Takona Agrovista Limited, as it exists today. It is a two-part web application for a Kenyan fresh herbs and horticultural produce exporter: a public marketing and inquiry landing page for international wholesale buyers, and a hidden `/admin` operational portal for internal export operators to record, edit, and analyze shipment costing and profit & loss. It is built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React icons, and Supabase (with a local browser preview fallback when Supabase environment variables are not configured).

The evidence is the rest of this document. It was taken from the code. Do not invent screens that are not described. If a detail you need is missing, name it as a gap instead of filling it with a typical pattern.

## Your job

You are one reviewer with three skills, used together:

1. **Senior UI designer.** Judge whether the interface looks and feels current for 2026 across two distinct categories: a B2B agricultural export marketing site and an internal shipment-costing operational desk. Current means clear hierarchy, a real type scale, a disciplined colour system, consistent controls, honest spacing, and motion that explains rather than decorates. Current does not mean a trend. Do not prescribe glass, a gradient mesh, a new display font, or a dark theme unless you can say which decision on which screen it improves. If the product already has a brand, extend it. Do not replace it with a generic kit.

2. **UX designer.** For each person and each screen, judge whether the next action is obvious, whether the empty, loading, and error states are designed, and whether the same action has the same name and the same visual weight everywhere. Cut decoration that pushes the task down. Keep density where the person is doing repetitive work.

3. **Design-systems designer.** Say what should become one component, what is already one component and is being bypassed, and what must stay bespoke. Name the file from this brief when you tell an engineer what to change.

## What you must return

Write **one markdown blueprint**, as long as it needs to be. Do not shorten it to a moodboard. Title it **Takona Agrovista Limited UI blueprint**.

Use this structure:

1. **Verdict.** In one page: what already feels like a finished product, what feels assembled from several eras, and the three changes that would move the whole interface the most.
2. **Visual system.** Type, colour, spacing, radius, elevation, icons, motion. What to keep, what to unify, what to stop using. Give concrete values only when you are changing a token that this brief already records. Do not introduce a parallel palette without saying which old token it replaces.
3. **Shell.** Navigation, headers, footers, account, and how the product behaves on a narrow screen. One shell, or a deliberate difference between marketing and the working product, with the difference stated.
4. **Screen by screen.** For every screen in this brief: keep, change, or rebuild. For each change: what the person sees, what problem it solves, which existing component it uses, and the empty, loading, and error state. Skip no screen because it is “just a table”.
5. **Cross-screen consistency.** The same action, status, and object should look the same. List the collisions you found in the evidence (two primaries, two tab styles, two words for one verb) and the rule that replaces them.
6. **Accessibility and input.** Contrast, focus, names for icon buttons, hit size, keyboard, reduced motion, form errors. Only the issues the evidence supports, plus the checks an engineer should run because the brief could not see pixels.
7. **Sequence.** A build order an engineer can start from. Mark each item S (one screen or one component), M (a token or a shared component used in many screens), or L (a shell or a navigation change). Put M items first when later screens depend on them.

Rules:

- Recommend a change only when it improves a task, a reading order, or consistency. “More modern” is not a reason by itself.
- Do not add product features that are not already on screen, unless the current screen cannot be understood without a missing state (an empty state, a confirmation, a back button). Mark those as interface gaps, not as a new product.
- Preserve the product’s constraints: no link to `/admin` anywhere on the public site; no public sign-up (invite-only admin auth with real password reset); KES/USD dual-currency costing workflow with live auto-calculated profit analysis; high-density tabular entry in the shipment editor so operators can work faster than Excel.
- Name files and components from this brief so the work can be implemented.
- Where a visual claim depends on a screenshot you do not have, say “verify on the running app” and describe the code evidence you do have.
- The blueprint may be as long as the interface requires. A short memo is a failed review.

---

## B1. Product, in one page

**What it is:** A web application for **Takona Agrovista Limited** (Nairobi, Kenya), a fresh culinary herbs and horticultural produce exporter shipping by air to international markets (e.g., Jeddah, Riyadh, Medina).

**Who it is for & main tasks:**
1. **Public Visitor / International Importer:** Learns what Takona exports, checks export/cold-chain standards, and submits an export inquiry via the contact form on `/`.
2. **Admin Operator (co-founders / export desk):** Signs in at the hidden `/admin` path to record new export shipments, return to update existing shipments, calculate real-time profitability per order (produce, packaging, service, and other costs in KES vs. USD sales and credit notes), review the Consolidated P&L across all orders, export P&L to CSV, and read incoming website inquiries.

**Platforms & width assumptions:** Responsive web application. No native mobile wrapper. The public site uses `max-w-6xl` (`1152px`); the admin portal uses `max-w-7xl` (`1280px`) and relies heavily on horizontal tables (`overflow-x-auto`) and a 3-column desktop grid in the shipment editor.

**How someone gets in:**
- Public visitors need no authentication on `/`.
- Admin operators navigate directly to `/admin` (unlinked from `/`). When Supabase is configured (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`), `src/middleware.ts` enforces Supabase Auth sessions and redirects unauthenticated users to `/admin/login`. Accounts are provisioned on the backend (no public sign-up). Users can reset passwords via `/admin/forgot-password` → email link → `/auth/callback` → `/admin/reset-password`.
- **Local Preview Mode:** If Supabase environment variables are missing or placeholders (`src/lib/supabase/config.ts`), middleware allows access and `/admin/login` accepts any email/password, storing a demo email in `localStorage` (`takona_demo_user_v1`) and loading 12 pre-seeded shipment orders in `localStorage` (`takona_shipments_v1`).

**What the interface is explicitly not:**
- Not an e-commerce store or checkout flow (inquiries only).
- Not a self-serve SaaS with public sign-up or role management (single admin role; all authenticated users have full read/write/delete access).
- Not a public directory to the admin portal (`/admin` is intentionally hidden from public navigation and footer).

---

## B2. How the app is built, only as it affects the UI

- **Framework:** Next.js `15.3.2` (App Router), React `19.1.0`, TypeScript `5.8.3` (`package.json`).
- **Styling:** Tailwind CSS `4.1.6` via `@tailwindcss/postcss` (`postcss.config.mjs`). No `tailwind.config.*` file; uses Tailwind v4 defaults imported via `@import "tailwindcss";` in `src/app/globals.css`.
- **Component library:** None. Zero headless or styled UI primitives (no Radix, shadcn, MUI, or Headless UI). All buttons, inputs, tables, badges, and cards are raw HTML elements with inline Tailwind utility classes.
- **Icons:** `lucide-react` `0.511.0`.
- **Font loading:** No web fonts loaded (`next/font` is not used). `src/app/globals.css` sets `font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;`.
- **Layout shells:**
  - Root layout: `src/app/layout.tsx` (sets `<html lang="en" className="scroll-smooth">` and `<body className="antialiased bg-white text-slate-900">`). No shared header or footer in root layout.
  - Public shell: Inline `<header>` and `<footer>` inside `src/app/page.tsx`.
  - Auth shell: Centered dark full-screen card layout duplicated independently in `src/app/admin/login/page.tsx`, `src/app/admin/forgot-password/page.tsx`, and `src/app/admin/reset-password/page.tsx`.
  - Admin shell: Inline sticky `<header>` and `<main>` inside `src/app/admin/page.tsx` (no `src/app/admin/layout.tsx`).
- **Global styles:** `src/app/globals.css` (13 lines total).

---

## B3. Tokens and foundations

There is **no formal design token system** beyond two CSS custom properties in `src/app/globals.css` (`--background: #ffffff; --foreground: #0f172a;`). Everything else is Tailwind v4 default utility classes repeated across files.

### Colours actually used

| Role | Classes / Values Used | Where Used |
| --- | --- | --- |
| Page background (public) | `bg-white`, `bg-slate-50`, `bg-emerald-950` | `src/app/page.tsx` |
| Page background (admin workspace) | `bg-slate-50` | `src/app/admin/page.tsx` |
| Page background (admin auth) | `bg-slate-950` (page), `bg-slate-900` (card), `bg-slate-950` (inputs) | `src/app/admin/login/page.tsx`, `forgot-password`, `reset-password` |
| Surface / Card | `bg-white` with `border-slate-200` | Public cards, Admin KPIs, Tables, Editor sections |
| Primary text | `text-slate-900` (light), `text-white` (dark) | All screens |
| Secondary / muted text | `text-slate-600`, `text-slate-500`, `text-slate-400` | Captions, table headers, placeholders |
| Brand / Primary action (light) | `bg-emerald-700 hover:bg-emerald-800 text-white` | Public header CTA, Contact submit, Admin tabs active, Admin New Shipment, Editor Save |
| Brand / Primary action (dark auth) | `bg-emerald-600 hover:bg-emerald-500 text-white` | Login, Forgot Password, Reset Password submit buttons |
| Hero primary CTA accent | `bg-amber-400 hover:bg-amber-300 text-slate-950` | Hero "Request Export Quote" button (`src/app/page.tsx`) |
| Hero gradient | `bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900` + radial `#34d399` | Hero section (`src/app/page.tsx`) |
| Success / Profit | `text-emerald-700`, `bg-emerald-50`, `border-emerald-200`, `text-emerald-400` (on dark total row) | Profit figures, Completed status pill, Inquiry received card |
| Danger / Loss / Error | `text-red-600`, `text-red-700`, `bg-red-50`, `border-red-200`, `bg-red-500/10 border-red-500/30 text-red-300` (dark auth) | Loss figures, error banners, delete icon hover |
| Warning / Info / In Progress | `bg-amber-50 border-amber-200 text-amber-900` (light banner), `bg-amber-50 text-amber-700` (status pill), `bg-amber-500/10 border-amber-500/30 text-amber-200` (dark auth) | Local Preview Mode banners, In Progress status |
| Info / Duplicate hover | `hover:text-blue-700 hover:bg-blue-50` | Duplicate icon button (`src/app/admin/page.tsx`) |
| Consolidated P&L footer | `bg-slate-900 text-white` | Total row (`src/components/admin/ConsolidatedPnL.tsx`) |

### Typography actually used

- **Family:** Single system sans-serif stack (`src/app/globals.css`), plus default browser `monospace` via `<code>` in preview-mode banners.
- **Scale in use:**
  - Hero H1: `text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight`
  - Section H2 (public): `text-3xl font-bold tracking-tight`
  - Auth H1: `text-2xl font-bold tracking-tight`
  - KPI / Net Profit numbers: `text-xl font-bold` (dashboard) and `text-2xl font-bold` (editor sidebar)
  - Card / Editor H2: `text-lg font-bold` or `text-base font-bold`
  - Section eyebrows & editor group headers: `text-xs` or `text-sm font-bold uppercase tracking-wider`
  - Body / Table / Inputs: `text-sm` (14px), `text-xs` (12px), and arbitrary `text-[11px]` for sub-labels (brand subtitle, invoice sub-text, status pills).

### Radius, shadow, border, spacing, breakpoints, motion

- **Radii:** Mixed across similar elements: `rounded-lg` (8px) on inputs and secondary buttons, `rounded-xl` (12px) on primary buttons, auth inputs, and tab bar, `rounded-2xl` (16px) on cards and sections, `rounded-full` on badges and quick-add chips.
- **Shadows:** `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg shadow-emerald-600/20`, `shadow-xl`. Almost every card has `border border-slate-200` plus `shadow-xs` or `shadow-sm`.
- **Breakpoints:** Standard Tailwind `sm` (640px), `md` (768px), `lg` (1024px).
- **Motion:** Only `transition` (default 150ms colour/bg/shadow transitions on hover) and `scroll-smooth` on `<html>`. No keyframe animations, no spinners, and **no `prefers-reduced-motion` handling**.
- **Dark mode:** No dark mode toggle or `dark:` classes. Instead, the 3 auth pages are hardcoded dark (`bg-slate-950`) while the public site (mostly light with dark hero/about) and admin workspace (`bg-slate-50`) are light.

---

## B4. Shared components

There is **no shared UI primitive library** (`Button`, `Input`, `Badge`, `Card`, `Modal`, `Toast` do not exist). Only three feature components exist under `src/components/`:

1. **`ContactForm`** (`src/components/ContactForm.tsx`) — Public inquiry form with 4 fields and success confirmation state. Used only on `src/app/page.tsx`.
2. **`ShipmentEditor`** (`src/components/admin/ShipmentEditor.tsx`) — Full shipment create/edit form with internal helper sub-component `LineItemSection` (defined in the same file). Used only inside `src/app/admin/page.tsx`.
3. **`ConsolidatedPnL`** (`src/components/admin/ConsolidatedPnL.tsx`) — Consolidated P&L table with CSV export button. Used only inside `src/app/admin/page.tsx`.

**Repeated local rebuilds (candidates for shared components):**
- Auth page wrapper (logo mark, centered header, dark `slate-900` card, error banner) is copy-pasted across `login/page.tsx`, `forgot-password/page.tsx`, and `reset-password/page.tsx`.
- Primary emerald buttons, text/number inputs, and status/margin pills are written inline with slightly varying paddings and radii on every screen.
- Delete confirmation uses native `window.confirm(...)` and delete errors use native `alert(...)` (`src/app/admin/page.tsx`).

---

## B5. Shell and navigation

There are **three separate shells**:

1. **Public Shell (`src/app/page.tsx`)**
   - **Sticky Header:** `h-auto py-4`, `bg-white/90 backdrop-blur-md border-b border-slate-200/80`.
     - Left: Brand anchor (`#`) with `Leaf` icon in `bg-emerald-700 rounded-xl` + "TAKONA AGROVISTA" / "Fresh Produce Exports".
     - Right (`hidden md:flex`): 4 anchor links in order: `"Products"` (`#products`), `"Export Standards"` (`#standards`), `"About Us"` (`#about`), `"Contact Export Desk"` (`#contact`, styled as `bg-emerald-700 rounded-lg` button).
     - **Mobile (`<768px`):** The entire `<nav>` is `hidden`. There is **no hamburger menu or mobile drawer**; mobile users must scroll to reach sections.
   - **Footer:** `border-t border-slate-200 bg-white py-8`. Left: `© 2026 Takona Agrovista Limited. All rights reserved.` Right: `Fresh Kenyan Herbs & Horticultural Exports`. No links.

2. **Auth Shell (`src/app/admin/login`, `forgot-password`, `reset-password`)**
   - Full-screen centered `bg-slate-950` container (`max-w-md`), brand `Leaf` badge (`bg-emerald-600`), page H1 + subtitle, single `bg-slate-900 border-slate-800` card. No header, no footer, no link back to `/`.

3. **Admin Shell (`src/app/admin/page.tsx`)**
   - **Sticky Header:** `h-16 bg-white border-b border-slate-200`.
     - Left: `Leaf` icon (`bg-emerald-700 rounded-xl`) + `"Takona Admin"` / `"Export Shipment Costing & Records"`.
     - Right: Signed-in email (`hidden sm:inline text-xs text-slate-500`) + `"Sign Out"` button (`border-slate-200`).
   - **Sub-navigation (when not editing a shipment):** Segmented tab bar (`bg-white border-slate-200 rounded-xl p-1`) with 3 tabs: `"Shipments (N)"`, `"Consolidated P&L"`, `"Inquiries (N)"`. Active tab: `bg-emerald-700 text-white`. Inactive: `text-slate-600`. Positioned beside the `"New Shipment"` primary button.
   - **No footer** in admin. No skip-to-content link anywhere in the app.

---

## B6. Inventory of screens

| # | Screen Name | Route / State | Source File | Access | Purpose |
| --- | --- | --- | --- | --- | --- |
| 1 | Public Landing Page | `/` | `src/app/page.tsx` + `src/components/ContactForm.tsx` | Public | Business profile, produce catalog, export standards, and inquiry form |
| 2 | Admin Login | `/admin/login` | `src/app/admin/login/page.tsx` | Public (unauthenticated) | Invite-only email/password sign-in |
| 3 | Admin Forgot Password | `/admin/forgot-password` | `src/app/admin/forgot-password/page.tsx` | Public | Request a Supabase password reset email |
| 4 | Admin Reset Password | `/admin/reset-password` | `src/app/admin/reset-password/page.tsx` | Reset-link session | Set a new password after clicking email link |
| 5 | Admin — Shipments Tab | `/admin` (`activeTab === "shipments"`) | `src/app/admin/page.tsx` | Authenticated Admin | KPI summary, search/filter, and CRUD table of all export shipments |
| 6 | Admin — Shipment Editor | `/admin` (`editingShipment !== null`) | `src/components/admin/ShipmentEditor.tsx` | Authenticated Admin | Create or edit a shipment with live costing and profit analysis |
| 7 | Admin — Consolidated P&L Tab | `/admin` (`activeTab === "pnl"`) | `src/components/admin/ConsolidatedPnL.tsx` | Authenticated Admin | Multi-order P&L summary table and CSV export |
| 8 | Admin — Inquiries Tab | `/admin` (`activeTab === "inquiries"`) | `src/app/admin/page.tsx` | Authenticated Admin | Read-only list of public contact form submissions |

*(Non-UI route: `/auth/callback` in `src/app/auth/callback/route.ts` exchanges Supabase PKCE `code` for a session and redirects to `next` or `/admin/login?error=invalid_link`. Note: `/admin/login` does not currently read or display the `?error=invalid_link` query parameter.)*

---

## B7. Each person, then each screen, then each control

### Persona 1: Public Visitor / International Importer
Trying to evaluate Takona Agrovista Limited as a Kenyan fresh produce supplier and submit an export inquiry. Owns Screen 1.

#### Screen 1: Public Landing Page
- **Path & files:** `/` — `src/app/page.tsx`, `src/components/ContactForm.tsx`.
- **Purpose:** Present the company, its export produce varieties, cold-chain/compliance standards, and capture buyer inquiries.
- **Regions (top to bottom):** Sticky Header → Hero (`bg-gradient-to-br from-emerald-950...`) → Products Grid (`#products`, `bg-slate-50`) → Export Standards (`#standards`, `bg-white`) → About Us & Stats (`#about`, `bg-emerald-950`) → Contact Section (`#contact`, `bg-slate-50`) → Footer (`bg-white`).
- **Controls:**
  - **Brand logo** — anchor link (`#`). Visible text: `"TAKONA AGROVISTA"` / `"Fresh Produce Exports"`. Scrolls to top.
  - **Nav links (4)** — anchor links (`#products`, `#standards`, `#about`, `#contact`). Labels: `"Products"`, `"Export Standards"`, `"About Us"`, `"Contact Export Desk"`. Hidden below `md` (`768px`).
  - **Request Export Quote** — primary hero anchor button (`#contact`, `bg-amber-400 text-slate-950`). Scrolls to contact form.
  - **Explore Produce Catalog** — secondary hero anchor button (`#products`, `bg-white/10 border-white/25`). Scrolls to products.
  - **Full Name \*** — text input, required, placeholder `"e.g. Ahmed Al-Mansoor"`. Note: `<label>` has no `htmlFor`/`id` association.
  - **Work Email \*** — email input, required, placeholder `"you@company.com"`. No `htmlFor`/`id`.
  - **Company / Importer Name** — text input, optional, placeholder `"e.g. Global Fresh Connections"`. No `htmlFor`/`id`.
  - **Order Inquiry / Message \*** — textarea (4 rows), required, placeholder `"Tell us about the produce varieties, weekly volumes, and destination airport..."`. No `htmlFor`/`id`.
  - **Send Export Inquiry** — submit button (`bg-emerald-700`). While pending: disabled, label `"Sending Inquiry..."`. On success: replaces form with confirmation card (`"Inquiry Received"`, `"Thank you for reaching out to Takona Agrovista Limited. Our export desk will respond within 24 hours."`) and `"Send Another Message"` button (resets form). On error: red box above button showing error message or `"Could not send message. Please try again."`.
- **Static placeholder contact details:** `exports@takonaagrovista.com`, `+254 700 000 000`, `Nairobi, Kenya (JKIA Export Corridor)`. (Not clickable `mailto:`/`tel:` links.)
- **Narrow viewport:** Header nav links disappear completely with no replacement menu. Product grid collapses 3→2→1 cols; Standards 3→1; About 2→1 (stats stay 2-col); Contact 5-col split stacks vertically; form name/email stack 2→1.

---

### Persona 2: Admin Operator (Co-founders / Export Desk)
Trying to authenticate securely, record and update export shipments faster than Excel, monitor profit margins, and review buyer inquiries. Owns Screens 2–8.

#### Screen 2: Admin Login
- **Path & file:** `/admin/login` — `src/app/admin/login/page.tsx`.
- **Purpose:** Authenticate provisioned admin users with email and password.
- **Regions:** Centered brand icon + `"Takona Admin Portal"` + subtitle `"Authorized personnel only. Sign in with your provisioned email."` → Optional amber `"Local Preview Mode"` info banner (shown only when Supabase is not configured) → Dark form card → Footer note `"Accounts are provisioned by the administrator. Public sign-up is disabled."`.
- **Controls:**
  - **Email Address** — email input, required, placeholder `"you@takonaagrovista.com"`. No `htmlFor`/`id`.
  - **Forgot password?** — link to `/admin/forgot-password`.
  - **Password** — password input, required, placeholder `"••••••••"`. No `htmlFor`/`id`. No show/hide password toggle.
  - **Sign In** — submit button (`bg-emerald-600`). While pending: disabled, label `"Signing in..."`. Calls `supabase.auth.signInWithPassword` (or sets demo user in `localStorage`) and navigates to `/admin`.
- **Feedback:** Error banner (`bg-red-500/10 text-red-300`) displays server error or `"Invalid credentials. Please check your email and password."`. **Gap:** Does not read `?error=invalid_link` from `/auth/callback`.
- **Narrow viewport:** Single column `max-w-md` with `px-4`, works cleanly on mobile.

#### Screen 3: Admin Forgot Password
- **Path & file:** `/admin/forgot-password` — `src/app/admin/forgot-password/page.tsx`.
- **Purpose:** Trigger a Supabase password reset email for an authorized admin.
- **Regions:** Brand icon + `"Reset Password"` + subtitle → Dark form card (or `"Check Your Email"` confirmation state).
- **Controls:**
  - **Admin Email Address** — email input, required, placeholder `"you@takonaagrovista.com"`.
  - **Send Reset Link** — submit button (`bg-emerald-600`). While pending: disabled, label `"Sending Reset Link..."`. Calls `supabase.auth.resetPasswordForEmail` with `redirectTo: ${siteUrl}/auth/callback?next=/admin/reset-password`. If Supabase is unconfigured, shows error explaining `.env.local` setup.
  - **Back to Sign In** — link to `/admin/login` (present in both form and sent states).
- **Feedback:** Success replaces form with `"Check Your Email"` and `"If <email> is registered as an admin, a password reset link has been sent..."`.

#### Screen 4: Admin Reset Password
- **Path & file:** `/admin/reset-password` — `src/app/admin/reset-password/page.tsx`.
- **Purpose:** Allow an admin arriving from a reset email link to set a new password.
- **Regions:** Brand icon + `"Set New Password"` + subtitle → Dark form card (or `"Password Updated"` confirmation state).
- **Controls:**
  - **New Password** — password input, required, `minLength={8}`, placeholder `"Minimum 8 characters"`.
  - **Confirm New Password** — password input, required, `minLength={8}`, placeholder `"Re-enter password"`.
  - **Update Password** — submit button (`bg-emerald-600`). While pending: disabled, label `"Updating Password..."`. Client-side checks: `"Password must be at least 8 characters long."` and `"Passwords do not match."`. Calls `supabase.auth.updateUser({ password })`. On success: shows `"Password Updated"` / `"Redirecting you to the admin dashboard..."` and redirects to `/admin` after 1500ms.
- **Gap:** No `"Back to Sign In"` link if the user lands here with an expired link.

#### Screen 5: Admin Dashboard — Shipments Tab
- **Path & file:** `/admin` (`activeTab === "shipments"`) — `src/app/admin/page.tsx`.
- **Purpose:** Overview of export financial KPIs and searchable/filterable table of all shipments with create, edit, duplicate, and delete actions.
- **Regions:** Sticky Admin Header → Optional amber Local Preview Mode banner → Tab bar + `"New Shipment"` button → 4 KPI cards → Search + Status filter bar → Shipments table.
- **Controls:**
  - **Sign Out** — header button. Signs out of Supabase (or clears demo user) and routes to `/admin/login`.
  - **Tab: Shipments (N)** — tab button (`activeTab = "shipments"`).
  - **Tab: Consolidated P&L** — tab button (`activeTab = "pnl"`).
  - **Tab: Inquiries (N)** — tab button (`activeTab = "inquiries"`).
  - **New Shipment** — primary button (`bg-emerald-700`). Opens `ShipmentEditor` pre-populated with next sequential `order_number`, today's date, `Jeddah`, `USD`, rate `125`, `in_progress`, and default starter rows for produce/packaging/service/other.
  - **Search input** — text input, placeholder `"Search by order #, customer, invoice #, destination, or AWB..."`. Live client-side filter.
  - **Status select** — native `<select>`, options: `"All Statuses"`, `"Draft"`, `"In Progress"`, `"Completed"`.
  - **Shipments Table** — 10 columns: `Order`, `Date`, `Customer` (with `Inv: ...` sub-line), `Destination`, `Weight`, `Net Sales`, `Total Cost`, `Net Profit` (amount + margin % sub-line), `Status`, `Actions`. Sorted descending by `order_number` (no clickable column sort).
    - **Order # button** — text button (`Order #N`). Opens `ShipmentEditor` for that shipment.
    - **Edit icon button** (`Pencil`) — opens `ShipmentEditor`. Has `title="Edit shipment"`, **no `aria-label`**.
    - **Duplicate icon button** (`Copy`) — clones line items into a new `draft` shipment with next `order_number` and blank invoice/AWB, opens `ShipmentEditor`. Has `title="Duplicate as new order"`, **no `aria-label`**.
    - **Delete icon button** (`Trash2`) — triggers native `window.confirm(...)`, then deletes from Supabase or `localStorage`. Has `title="Delete shipment"`, **no `aria-label`**.
- **Statuses & Badges:** `completed` (`bg-emerald-50 text-emerald-700`), `in_progress` (`bg-amber-50 text-amber-700`), `draft` (`bg-slate-100 text-slate-600`). Profit text: `text-emerald-700` / loss: `text-red-600`.
- **Loading / Empty / Error:**
  - Loading: full-page centered text `"Loading Takona Admin Portal..."` (no skeleton or spinner).
  - Empty: `"No shipments found. Click “New Shipment” to record one."`
  - Error on initial fetch: **missing** (silently leaves `shipments` empty). Error on delete: native `alert(error.message)`.
- **Narrow viewport:** User email hidden below `sm`. Tab bar and `"New Shipment"` stack vertically. KPI cards collapse 4→2→1. Search and status select stack vertically. Table scrolls horizontally (`overflow-x-auto`).

#### Screen 6: Admin Dashboard — Shipment Editor (New / Edit)
- **Path & file:** `/admin` (`editingShipment !== null`) — `src/components/admin/ShipmentEditor.tsx`.
- **Purpose:** Fast, structured entry and updating of all shipment metadata, 4 cost tables, and sales figures with real-time profit calculation.
- **Regions:** Top action bar (Back button, title `"New Shipment — Order No.X"` or `"Edit Order No.X"`, subtitle, Cancel, Save Shipment) → Optional red error banner → 2-column desktop layout (`lg:grid-cols-3`): Left (`lg:col-span-2`) contains 6 numbered cards (`1. Shipment Information`, `2. Produce Purchases`, `3. Packaging Costs`, `4. Service Costs`, `5. Other Expenses`, `6. Sales & Notes`); Right (`lg:sticky lg:top-6`) contains `"Live Profit Analysis"` card + duplicate `"Save Shipment"` button.
- **Controls:**
  - **Back button** — icon-only `ArrowLeft` button. Calls `onCancel` (no unsaved-changes confirmation!). **Missing `aria-label` and `title`.**
  - **Cancel** — secondary button. Calls `onCancel` immediately.
  - **Save Shipment** (appears twice: top bar and bottom of sticky sidebar) — submit button (`bg-emerald-700`). While pending: disabled, label `"Saving..."`.
  - **Section 1 (Shipment Information):** 9 inputs: `Order Number *` (number, required), `Customer Name *` (text, required, `<datalist>` autocomplete from existing customers), `Shipment Date *` (date, required), `Invoice Number` (text), `Export Country / Destination` (text), `Airway Bill No.` (text), `Exchange Rate (USD / KES)` (number, step `0.01`), `Status` (select: `Draft`, `In Progress`, `Completed`). *(Note: `currency` exists in state defaulting to `"USD"` but has no visible input.)*
  - **Sections 2–5 (`LineItemSection`):** Each section has:
    - Quick-add preset chips (Produce: 8 chips; Packaging: 8 chips; Service: 12 chips; Other: 4 chips) — clicking appends a pre-filled row.
    - Section 4 (`Service Costs`) also has `"Sync Freight Qty (N kg)"` button — sets quantity of any row named `"Freight fees"` to `totalProduceQty`.
    - Editable table (`Item`, `Qty`, `Unit Price (KES)`, read-only `Total (KES)`, delete `Trash2` icon button with `title="Remove row"` and no `aria-label`).
    - `"+ Add Custom Row"` text button — appends a blank row.
    - Empty table copy: `"No items yet. Click a quick-add chip above or add a custom row."`
  - **Section 6 (Sales & Notes):** `Invoice Amount (USD)` (number), `Invoice Amount (KES)` (read-only calculated text), `Credit Notes (KES, negative if deducted)` (number), `Internal Notes` (textarea, 3 rows).
- **Narrow viewport:** Sticky sidebar drops below Section 6 (`lg:grid-cols-3` → 1 column). Top bar stacks vertically. Line-item tables scroll horizontally (`overflow-x-auto`).

#### Screen 7: Admin Dashboard — Consolidated P&L Tab
- **Path & file:** `/admin` (`activeTab === "pnl"`) — `src/components/admin/ConsolidatedPnL.tsx`.
- **Purpose:** View revenue, cost breakdown, net profit, and margin across all orders with a grand total row and CSV export.
- **Regions:** Single white card with header (`"Takona Agrovista Limited — Consolidated P&L"`, subtitle, `"Export CSV"` button) → 10-column table (`Order`, `Customer`, `Net Sales`, `Produce`, `Packaging`, `Service`, `Other`, `Total Cost`, `Net Profit`, `Margin`) sorted ascending by `order_number` → Dark `bg-slate-900` `<tfoot>` totals row.
- **Controls:**
  - **Export CSV** — button (`border-slate-300`). Downloads `takona-consolidated-pnl-YYYY-MM-DD.csv`.
  - **Table rows** — entire `<tr>` is clickable (`onClick` opens `ShipmentEditor` for that order). **Accessibility gap:** clickable `<tr>` is not keyboard-focusable (`tabIndex` / button missing).
- **Empty state:** **Missing** (renders empty `<tbody>` and a `TOTAL (0 Orders)` row of zeros).
- **Narrow viewport:** Header stacks; table scrolls horizontally.

#### Screen 8: Admin Dashboard — Inquiries Tab
- **Path & file:** `/admin` (`activeTab === "inquiries"`) — `src/app/admin/page.tsx`.
- **Purpose:** Display contact messages submitted from the public website.
- **Regions:** Single white card with header (`"Website Contact Inquiries"`, subtitle) → Vertical list of inquiries (name, optional company in parentheses, timestamp, email, message body).
- **Controls:** None. Read-only list. **Gap:** `status` (`new` / `read` / `replied`) exists in the database schema and TypeScript type, and `update` RLS policy exists, but there is no UI to mark inquiries as read/replied or click to email.
- **Empty state:** `"No inquiries received yet."`

---

## B8. Voice and content

- **Language:** English throughout; currency formatted in `KES` (`en-KE`) and `USD` (`en-US`).
- **Tone:**
  - Public site: Confident B2B agricultural export marketing (`"Farm-Fresh Kenyan Herbs & Produce, Delivered by Air."`, `"Built for Reliable International Trade"`).
  - Auth screens: Formal, restrictive operational tone (`"Authorized personnel only. Sign in with your provisioned email."`).
  - Admin workspace: Direct, utilitarian operational language (`"All totals and profit margins calculate automatically as you type."`).
- **Inconsistent labels / verbs:**
  - Order identifiers appear as `"Order No.5"` (editor title, KPI card), `"Order #5"` (shipments table), and `"#5"` (Consolidated P&L).
  - Submit/action verbs vary: `"Send Export Inquiry"`, `"Sign In"`, `"Send Reset Link"`, `"Update Password"`, `"New Shipment"`, `"Save Shipment"`.
  - `"Total Service Charges"` in the editor's Profit Analysis sidebar vs. `"Service Costs"` in Section 4 vs. `"Service"` in Consolidated P&L.
- **Unfinished / placeholder copy:**
  - Public contact section displays placeholder phone `+254 700 000 000` and `exports@takonaagrovista.com` (`src/app/page.tsx`).
  - No `"lorem"` or `"TODO"` strings exist in the UI.

---

## B9. Where the interface already disagrees with itself

1. **Three completely different visual themes in one product:** Public site is bright marketing with dark emerald hero/about sections and an `amber-400` primary CTA; Auth pages are full-screen dark `slate-950` with `emerald-600` buttons; Admin workspace is light `slate-50` with `emerald-700` buttons.
2. **Two primary green shades:** `bg-emerald-700` on public & admin workspace vs. `bg-emerald-600` on auth pages.
3. **Inconsistent border radii:** `rounded-lg` on form inputs in `ContactForm` and `ShipmentEditor`, `rounded-xl` on inputs in auth pages and search bar, `rounded-xl` on some buttons and `rounded-lg` on others.
4. **No mobile navigation on the public site:** `<nav className="hidden md:flex">` hides all 4 links below `768px` with no hamburger menu or alternative navigation (`src/app/page.tsx`).
5. **Broken auth error handoff:** `src/app/auth/callback/route.ts` redirects failed/expired links to `/admin/login?error=invalid_link`, but `src/app/admin/login/page.tsx` never reads `searchParams` and shows no error message.
6. **Silent data-fetch errors vs. native browser dialogs:** Initial Supabase fetch errors in `src/app/admin/page.tsx` are silently ignored, while delete confirmation uses `window.confirm` and delete errors use `alert()`.
7. **Unsaved-changes data loss risk:** Clicking `Back` or `Cancel` in `ShipmentEditor.tsx` discards all edits immediately without confirmation.
8. **Missing form label associations & icon-button accessible names:** Almost all `<label>` elements lack `htmlFor`/`id` bindings; icon-only buttons (`ArrowLeft`, `Pencil`, `Copy`, `Trash2`) lack `aria-label` (and `ArrowLeft` lacks `title` too).
9. **Keyboard-inaccessible P&L rows:** `ConsolidatedPnL.tsx` puts `onClick` on `<tr>` with no keyboard handler or focusable button, whereas the Shipments table uses a `<button>` on the Order # cell.
10. **Unused schema/type fields in UI:** `ContactInquiry.status` (`new`/`read`/`replied`) and `Shipment.currency` exist in the data model but have no UI controls.
11. **Duplicate Save button in `ShipmentEditor.tsx`:** `"Save Shipment"` appears in both the top bar and the bottom of the sticky sidebar, which can appear right next to each other on medium/small viewports.
12. **No `prefers-reduced-motion` support:** `scroll-smooth` and `transition` utilities run unconditionally.

---

## B10. What you could not verify

- **Rendered pixels & exact contrast ratios:** This brief was compiled by reading the source code directly; visual contrast (especially `text-emerald-200` on `bg-emerald-400/10` in the hero badge, `text-slate-400` on `bg-slate-900` in auth cards, and `text-amber-700` on `bg-amber-50`) should be verified on the running app.
- **Live Supabase Auth email flow:** Password reset email delivery and `/auth/callback` redirect behaviour were verified in code only (Supabase keys are not yet populated in `.env.local`).
- **Narrow-viewport table ergonomics:** Horizontal scrolling of the 10-column Shipments table, 10-column Consolidated P&L table, and 5-column LineItem tables on 375px–430px mobile screens was inferred from `overflow-x-auto` classes and not visually inspected.
