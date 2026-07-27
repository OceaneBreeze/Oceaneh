# Morning Meals

Modern food ordering website for **Morning Meals**, a South African home-cooked meal delivery
business. Every meal is **R60**, orders close at **9:00 AM** and deliveries run between
**9:00 AM and 10:00 AM**.

Built with React + Vite, Tailwind CSS, Framer Motion, React Router, Firebase
(Auth / Firestore / Storage), EmailJS, WhatsApp deep links and PWA offline support.

## Quick start

```bash
npm install
cp .env.example .env   # optional: add Firebase / EmailJS credentials
npm run dev            # http://localhost:5173
```

Requires Node 22 (see `.nvmrc`).

### Demo mode

The app runs **without any credentials**. When `VITE_FIREBASE_*` is not set, authentication,
meals, orders and reviews use a local persistence layer (`src/services/localStore.js`) so the
whole flow — ordering, dashboards, admin — can be explored offline. Sign in with any email;
`admin@morningmeals.co.za` unlocks the admin dashboard.

Adding the Firebase variables switches every service to the real project with no code changes.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with oxlint |

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_*` | Firebase project (Auth, Firestore, Storage). Omit for demo mode. |
| `VITE_EMAILJS_SERVICE_ID` / `_TEMPLATE_ID` / `_PUBLIC_KEY` | Order confirmation emails |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number in international format, e.g. `27812345678` |
| `VITE_BUSINESS_PHONE`, `VITE_BUSINESS_EMAIL` | Contact details shown on the site |
| `VITE_ADMIN_EMAILS` | Comma separated emails that get admin access |

## Project structure

```
src/
  config/site.js        Business rules: cut-off time, delivery window, payments, loyalty tiers
  components/
    layout/             Sticky navbar, notice banner, footer, floating WhatsApp button
    ui/                 Reusable primitives (Button, Badge, Modal, Rating, FoodImage…)
    home/               Hero, countdown, stats, testimonials, gallery, daily special
    menu/               Meal cards, search + filters, extras selector, customise modal
    cart/               Slide-out cart drawer
    orders/             Order card and live status tracker
    admin/              Meal editor and sales overview
  context/              Theme (dark/light), Auth, Cart, Favorites providers
  hooks/                useMeals, useReviews, useOrders, useOrderWindow (9 AM rule)
  services/             Firestore/Storage access, notifications, receipts, CSV export
  pages/                Route level screens (lazy loaded)
```

## Business rules

* Every meal is R60; extras are priced separately (extra chicken R20, extra beef R25,
  extra pap/rice R10, cold drink R15, water R10).
* Same-day delivery only for orders placed **before 9:00 AM**. After the cut-off the checkout
  automatically shows *"Orders placed after 9:00 AM will be delivered tomorrow."* and the
  earliest selectable delivery date moves to the next day. See `src/hooks/useOrderWindow.js`.
* Delivery fee R15, free over R240.
* Loyalty: 1 point per order — 10 points = free drink, 25 = R20 discount, 50 = free meal.

## Firebase setup

1. Create a Firebase project and enable **Email/Password** authentication, **Firestore** and
   **Storage**.
2. Copy the web app config into `.env`.
3. Deploy the included rules: `firebase deploy --only firestore:rules,storage:rules`
   (`firestore.rules`, `storage.rules`).
4. Open the admin dashboard and press **Reset menu** to seed the four standard meals.

Collections: `meals`, `orders`, `reviews`, `users`.

## Deployment

* **Firebase Hosting** — `npm run build && firebase deploy` (`firebase.json` included).
* **Vercel** — build `npm run build`, output `dist` (`vercel.json` adds SPA rewrites).
* **Netlify** — same build settings; `public/_redirects` handles SPA routing.

## Extending

The code is intentionally modular so the roadmap features drop in without rewrites:
driver app and GPS tracking (extend `orders` with a `driver` field and the status flow in
`src/config/site.js`), coupon codes and referrals (`applyDiscount` already exists on the cart
context), online payments (add a provider call in `src/pages/Checkout.jsx` where the payment
method is resolved), multiple branches (add a branch field to `site.js` and the meal documents),
and AI recommendations or chatbots (consume the same `useMeals`/`useOrders` hooks).
