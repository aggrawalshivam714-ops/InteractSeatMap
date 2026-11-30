# 🎭 Lumina Grand Theatre — Interactive Ticket Booking System

An enterprise-grade, high-performance foundation for a modern Interactive Theatre & Opera Ticket Booking System. Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Zustand**, **Framer Motion**, and a custom **Scalable SVG Theatre Seating Engine**.

---

## 🌟 Executive Overview & Design System

The system embodies a **luxurious theatre-ticketing aesthetic** designed for world-renowned opera houses, West End venues, and Broadway stages:

* **Atmospheric Palette**: Deep obsidian noir backgrounds (`#090A0F`, `#12141D`), antique gold accents (`#F59E0B`, `#FCD34D`), royal amethyst touches (`#8B5CF6`), and emerald seat tiers.
* **Theatrical Lighting**: Simulated warm proscenium spotlight rays, stage footlights, and acoustic wave guides.
* **Glassmorphism**: Multi-layered backdrop blurs (`backdrop-blur-xl`), 1px subtle golden borders, and floating contextual tooltips.
* **Typography**: Regal serif headings (*Playfair Display*, *Cinzel*) coupled with clean, legible geometric sans-serif for numbers and metadata (*Plus Jakarta Sans*).

---

## 🛠️ Technology Stack

| Technology | Version / Purpose |
| :--- | :--- |
| **React** | `^19.3.1` — Modern concurrent React components |
| **TypeScript** | `^5.9.3` — Strict type safety, clean domain models, and zero `any` |
| **Vite** | `^8.3.6` — Lightning-fast ES module development server and optimized bundler |
| **Tailwind CSS** | `^4.3.5` with `@tailwindcss/vite` — Modern utility-first CSS engine |
| **Zustand** | `^5.1.0` — Lightweight reactive state management with persistence |
| **Framer Motion** | `^14.14.0` — Smooth fluid layout transitions and spring physics |
| **React Router** | `^7.18.6` — Client-side declarative routing and navigation |
| **Lucide React** | `^1.77.0` — Consistent iconography across all pages and widgets |
| **SVG Seating Engine**| Pure mathematical polar coordinate generation for curved proscenium auditorium seating |

---

## 🏛️ Scalable Folder Architecture

The project adheres to a clean, modular architecture separating concerns across dedicated directories:

```
interactive-seat/
├── public/
│   ├── favicon.svg
│   └── theatre-icon.svg             # Custom theatrical emblem
├── src/
│   ├── assets/                      # Static brand imagery and graphics
│   ├── components/
│   │   ├── common/                  # Reusable atomic UI components
│   │   │   ├── Badge.tsx            # Status pills and tier indicators
│   │   │   ├── Button.tsx           # Framer Motion animated buttons (primary, secondary, outline, ghost)
│   │   │   ├── Card.tsx             # Glassmorphic containers with custom border glows
│   │   │   ├── Modal.tsx            # Accessible backdrop-blur dialogs
│   │   │   ├── Tooltip.tsx          # Floating hover tooltips
│   │   │   └── index.ts             # Central re-exports
│   │   ├── layout/                  # Application layout wrappers
│   │   │   ├── Footer.tsx           # Venue contacts, box office hours, guarantees
│   │   │   ├── Navbar.tsx           # Sticky navigation, cart summary badge, active hold timer
│   │   │   ├── PageContainer.tsx    # Atmospheric stage spotlight background shell
│   │   │   └── index.ts
│   │   ├── seating/                 # The core SVG seating engine
│   │   │   ├── TheatreMap.tsx       # Interactive SVG auditorium seating plan
│   │   │   ├── TheatreStage.tsx     # Curved stage apron, footlights, proscenium arch
│   │   │   ├── SeatNode.tsx         # SVG theatre chair (backrest, cushion, armrests, accessibility dot)
│   │   │   ├── SeatingLegend.tsx    # Filterable tier chips (VIP, Premium, Standard, Balcony)
│   │   │   ├── SeatingSummaryBar.tsx# Floating bottom dock with selected seats & checkout CTA
│   │   │   ├── ZoomControls.tsx     # Zoom in, zoom out, reset pan/scale
│   │   │   └── index.ts
│   │   └── booking/                 # Checkout and confirmation widgets
│   │       ├── ShowtimeSelector.tsx # Date & time selector pills
│   │       ├── TicketReceiptCard.tsx# Boarding-pass style ticket pass with QR/barcode
│   │       └── index.ts
│   ├── data/                        # Mock data and configuration matrices
│   │   ├── pricingTiers.ts          # Tier definitions, prices, colors, perks
│   │   ├── showsData.ts             # Repertoire catalog (The Phantom's Requiem, Hamlet, Swan Lake)
│   │   ├── theatreConfig.ts         # Auditorium dimensions and concentric row seat generator
│   │   └── index.ts
│   ├── hooks/                       # Custom reusable React hooks
│   │   ├── useCountdownTimer.ts     # 10-minute hold reservation timer with warning threshold
│   │   ├── useSeating.ts            # Filtered seats, tier aggregations, capacity metrics
│   │   └── index.ts
│   ├── pages/                       # Route view components
│   │   ├── HomePage.tsx             # Productions showcase, featured premiere, synopsis
│   │   ├── SeatingPage.tsx          # The centerpiece interactive SVG seating plan
│   │   ├── CheckoutPage.tsx         # Patron details, order breakdown, cart hold countdown
│   │   ├── ConfirmationPage.tsx     # Official ticket pass, barcode, arrival guidelines
│   │   ├── NotFoundPage.tsx         # Theatrical 404 screen
│   │   └── index.ts
│   ├── routes/                      # React Router configuration
│   │   └── index.tsx                # AppRoutes definition with layout integration
│   ├── stores/                      # Zustand state management
│   │   ├── useBookingStore.ts       # Selected show, showtimes, seats, hold timer, customer info
│   │   ├── useUIStore.ts            # Zoom level, active tier filter, hovered seat, modals
│   │   └── index.ts
│   ├── types/                       # TypeScript interfaces and domain models
│   │   ├── booking.ts               # Booking, PriceBreakdown, CustomerDetails
│   │   ├── show.ts                  # Show, Showtime
│   │   ├── theatre.ts               # Seat, SeatTier, SeatStatus, Section, TheatreConfig
│   │   └── index.ts
│   ├── utilities/                   # Helper functions
│   │   ├── cn.ts                    # Tailwind class merge utility (clsx + tailwind-merge)
│   │   ├── formatters.ts            # Currency ($), date/time, countdown (MM:SS), reference code
│   │   ├── seatingMath.ts           # Polar-to-Cartesian trigonometry, stage distance
│   │   └── index.ts
│   ├── App.tsx                      # Root application wrapper with BrowserRouter
│   ├── index.css                    # Tailwind CSS v4 setup, stage glows, custom scrollbars
│   └── main.tsx                     # React DOM root entry
├── eslint.config.js                 # Modern ESLint 9+ flat configuration
├── index.html                       # HTML entry with Playfair Display & Plus Jakarta Sans
├── package.json                     # Dependency manifests & NPM scripts
├── tsconfig.app.json                # Strict TypeScript configuration with `@/*` path alias
├── tsconfig.json                    # Solution configuration
├── tsconfig.node.json               # Node tooling TypeScript configuration
└── vite.config.ts                   # Vite bundler configuration with `@tailwindcss/vite`
```

---

## 🎯 Day 1 Foundation Highlights

1. **Scalable SVG Seating Engine**:
   - Geometrically placed curved rows modeling an authentic proscenium amphitheater (Orchestra Stalls, Dress Circle Mezzanine, Royal Balcony, and Flanking Private Royal Boxes).
   - Ergonomic SVG seat glyphs with backrests, cushions, and armrests.
   - Real-time seat status transitions: `available`, `selected`, `reserved`, `accessible`.
   - Dynamic tier-based color gradients (VIP Gold, Premium Violet, Standard Emerald, Balcony Cyan).
   - Interactive SVG hover tooltip with seat row, number, section name, price, and status.
   - Interactive zoom & reset controls.

2. **Zustand State Architecture**:
   - `useBookingStore`: Tracks selected show, showtime, chosen seats (up to 8 tickets per transaction), calculated fee breakdowns, patron details, and confirmed bookings with LocalStorage persistence.
   - `useUIStore`: Manages zoom factor, tier filter chips, modal dialogs, and active tooltips.

3. **10-Minute Cart Hold Reservation Engine**:
   - Selecting a seat starts a 10-minute hold reservation timer.
   - Displays real-time countdown in the navbar, summary bar, and checkout screen.
   - Subtle pulse and warning state under 2 minutes.

4. **Multi-Page Routing**:
   - `/`: Curated season productions with synopsis, duration, ratings, and instant booking CTA.
   - `/seating`: The full interactive SVG auditorium map with tier filters and sticky checkout bar.
   - `/checkout`: Attendee information form, itemized price breakdown, and confirmation trigger.
   - `/confirmation`: Digital admission pass with mock barcode stub, arrival instructions, and print option.
   - `*`: Thematic 404 page ("The Curtain Has Fallen").

---

## 🚀 Getting Started

### Prerequisites

* **Node.js**: v18.0.0 or later (tested on Node v24)
* **npm**: v9.0.0 or later

### Installation

```bash
# Clone or navigate to the workspace
cd "interactive-seat"

# Dependencies are already installed, or run:
npm install
```

### Development Server

Start the local Vite development server:

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

### Production Build

Compile TypeScript and build the optimized production distribution:

```bash
npm run build
```

Output will be generated in `dist/`.

### Linting & Code Quality

Validate all TypeScript and React code using ESLint:

```bash
npm run lint
```

Or auto-fix formatting:

```bash
npm run lint:fix
```

---

## 🔮 Roadmap (Day 2 & Beyond)

* [ ] 3D Stage Sightline Simulator (mini POV preview from the selected seat's angle)
* [ ] Multi-seat drag-select / contiguous party seat recommender
* [ ] Stripe / Apple Pay checkout integration
* [ ] Group discount coupon codes & seasonal gift vouchers
* [ ] Real-time WebSocket seating hold synchronization for concurrent patrons
