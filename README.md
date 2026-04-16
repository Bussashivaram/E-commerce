<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.4-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-Database_&_Auth-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/shadcn/ui-Components-000?style=for-the-badge" alt="shadcn/ui" />
</p>

<h1 align="center">ShopNest</h1>

<p align="center">
  <strong>A modern, full-stack e-commerce web application built with Next.js, Supabase, and Tailwind CSS.</strong>
</p>

<p align="center">
  <a href="#features">Features</a> &bull;
  <a href="#tech-stack">Tech Stack</a> &bull;
  <a href="#getting-started">Getting Started</a> &bull;
  <a href="#project-structure">Project Structure</a> &bull;
  <a href="#database-schema">Database</a> &bull;
  <a href="#pages--routes">Pages</a> &bull;
  <a href="#design-system">Design System</a> &bull;
  <a href="#admin-panel">Admin Panel</a> &bull;
  <a href="#deployment">Deployment</a>
</p>

---

## Features

### Storefront
- **Homepage** &mdash; Hero carousel, category showcase, featured products, promotional banner, new arrivals, and trust badges
- **Product Catalog** &mdash; Filterable product listing with category, price range slider, sort options, and search
- **Product Detail** &mdash; Image gallery, tabbed descriptions, ratings, related products, and quick add-to-cart
- **Shopping Cart** &mdash; Quantity controls, coupon code input, real-time order summary, and persistent cart (localStorage)
- **Multi-Step Checkout** &mdash; Information &rarr; Shipping &rarr; Payment &rarr; Confirmation (mock payment flow)
- **Search** &mdash; Global search modal with `Cmd+K` / `Ctrl+K` shortcut and debounced input
- **Responsive Design** &mdash; Fully responsive across mobile, tablet, and desktop breakpoints

### Authentication
- **Email/Password** login and registration with Supabase Auth
- **Google OAuth** integration
- **Password Recovery** flow
- **Route Protection** &mdash; Middleware guards for `/account` and `/admin` routes

### Customer Account
- **Dashboard** &mdash; Overview of recent orders and account info
- **Order History** &mdash; List of past orders with status badges
- **Order Detail** &mdash; Timeline tracker with status progression (Confirmed &rarr; Processing &rarr; Shipped &rarr; Delivered)
- **Wishlist** &mdash; Save favorite products for later
- **Addresses** &mdash; Manage saved shipping addresses
- **Settings** &mdash; Update profile, email, and password

### Admin Panel (`/admin`)
- **Dashboard** &mdash; Revenue, orders, products, and customer stats with trend indicators
- **Products Management** &mdash; Full CRUD (create, read, update, delete) with image upload UI, category/brand assignment, stock tracking, and active/featured toggles
- **Orders Management** &mdash; Filterable order table with status badges, detail view with line items, and status update controls
- **Categories Management** &mdash; Visual category cards with CRUD operations
- **Coupons Management** &mdash; Create percentage or fixed-amount discount codes with min order, max uses, and expiry controls
- **Customers List** &mdash; Customer directory with order count, total spend, and join date

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com) (base-nova style, 22+ components) |
| **Database & Auth** | [Supabase](https://supabase.com) (PostgreSQL, Auth, Row Level Security) |
| **State Management** | [Zustand](https://zustand-demo.pmnd.rs) (cart store with localStorage persist) |
| **Forms & Validation** | [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) |
| **Animations** | [Framer Motion](https://www.framer.com/motion) |
| **Icons** | [Lucide React](https://lucide.dev) |
| **Notifications** | [Sonner](https://sonner.emilkowal.dev) (toast notifications) |
| **Fonts** | Plus Jakarta Sans (headings/body) + DM Mono (prices) |
| **Package Manager** | [pnpm](https://pnpm.io) |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **pnpm** installed (`npm install -g pnpm`)
- A **Supabase** project (free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/Bussashivaram/E-commerce.git
cd E-commerce
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

> You can find these values in your Supabase project dashboard under **Settings &rarr; API**.

### 4. Set Up the Database

1. Go to your Supabase project's **SQL Editor**
2. Copy the contents of `supabase/schema.sql`
3. Run the SQL to create all tables, triggers, RLS policies, and indexes

### 5. Seed Demo Data

```bash
npx tsx scripts/seed.ts
```

This populates the database with 6 categories, 8 products, 16 product images, and 3 coupon codes.

### 6. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 7. Build for Production

```bash
pnpm build
pnpm start
```

---

## Project Structure

```
shopnest/
├── app/
│   ├── (auth)/                    # Auth pages (login, register, forgot-password)
│   │   ├── layout.tsx             # Centered card layout
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── forgot-password/page.tsx
│   │
│   ├── (shop)/                    # Public storefront
│   │   ├── layout.tsx             # Navbar + Footer wrapper
│   │   ├── page.tsx               # Homepage
│   │   ├── products/
│   │   │   ├── page.tsx           # Product listing with filters
│   │   │   └── [slug]/page.tsx    # Product detail page
│   │   ├── cart/page.tsx          # Shopping cart
│   │   └── checkout/page.tsx      # Multi-step checkout
│   │
│   ├── account/                   # Protected customer account
│   │   ├── layout.tsx             # Sidebar navigation layout
│   │   ├── page.tsx               # Account dashboard
│   │   ├── orders/page.tsx        # Order history
│   │   ├── orders/[id]/page.tsx   # Order detail with timeline
│   │   ├── wishlist/page.tsx
│   │   ├── addresses/page.tsx
│   │   └── settings/page.tsx
│   │
│   ├── admin/                     # Protected admin panel
│   │   ├── layout.tsx             # Admin sidebar layout
│   │   ├── page.tsx               # Admin dashboard
│   │   ├── products/page.tsx      # Products CRUD
│   │   ├── orders/page.tsx        # Orders management
│   │   ├── categories/page.tsx    # Categories CRUD
│   │   ├── coupons/page.tsx       # Coupons management
│   │   └── customers/page.tsx     # Customer list
│   │
│   ├── auth/callback/route.ts     # OAuth callback handler
│   ├── layout.tsx                 # Root layout (fonts, providers)
│   └── globals.css                # Tailwind theme & custom styles
│
├── components/
│   ├── ui/                        # shadcn/ui components (22+)
│   ├── layout/                    # Navbar, Footer, MobileMenu, SearchModal
│   ├── home/                      # Homepage sections
│   ├── cart/                      # CartDrawer (slide-out)
│   └── shared/                    # ProductCard, Rating, PriceDisplay, etc.
│
├── lib/
│   ├── supabase/                  # Supabase clients (browser, server, admin)
│   ├── constants.ts               # Demo data & site config
│   └── utils.ts                   # cn() utility
│
├── store/
│   ├── cart-store.ts              # Zustand cart (localStorage persist)
│   └── ui-store.ts                # UI state (mobile menu, search modal)
│
├── hooks/
│   ├── useAuth.ts                 # Authentication hook
│   └── useDebounce.ts             # Debounce hook
│
├── types/
│   ├── database.ts                # Supabase DB types (12 tables)
│   └── index.ts                   # Shared type exports
│
├── scripts/
│   └── seed.ts                    # Database seed script
│
├── supabase/
│   └── schema.sql                 # Complete database schema
│
├── public/images/
│   ├── hero/                      # 3 hero banner images
│   ├── categories/                # 6 category images
│   ├── products/                  # 20 product images
│   └── banners/                   # 2 promotional banners
│
├── middleware.ts                   # Auth route protection
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json
```

---

## Database Schema

The application uses **12 tables** in Supabase (PostgreSQL) with Row Level Security (RLS) enabled.

```
┌──────────────┐     ┌──────────────┐     ┌────────────────┐
│   profiles   │     │  categories  │     │    products     │
│──────────────│     │──────────────│     │────────────────│
│ id (FK auth) │     │ id           │◄────│ category_id    │
│ full_name    │     │ name         │     │ name, slug     │
│ avatar_url   │     │ slug         │     │ price          │
│ phone        │     │ description  │     │ compare_at_price│
│ role         │     │ image_url    │     │ stock_quantity │
│ created_at   │     │ parent_id    │     │ is_active      │
│ updated_at   │     │ sort_order   │     │ is_featured    │
└──────┬───────┘     └──────────────┘     │ brand, sku     │
       │                                   │ tags, metadata │
       │                                   └───────┬────────┘
       │                                           │
       │         ┌────────────────┐    ┌───────────┴────────┐
       │         │ product_images │    │      reviews       │
       │         │────────────────│    │────────────────────│
       │         │ product_id(FK) │    │ product_id (FK)    │
       │         │ url            │    │ user_id (FK)       │
       │         │ alt_text       │    │ rating (1-5)       │
       │         │ sort_order     │    │ title, comment     │
       │         │ is_primary     │    │ is_verified        │
       │         └────────────────┘    └────────────────────┘
       │
       │    ┌──────────────┐     ┌──────────────────┐
       ├───►│   orders     │     │   order_items    │
       │    │──────────────│     │──────────────────│
       │    │ order_number │◄────│ order_id (FK)    │
       │    │ user_id (FK) │     │ product_id       │
       │    │ status       │     │ product_name     │
       │    │ subtotal     │     │ quantity         │
       │    │ shipping_amt │     │ unit_price       │
       │    │ tax_amount   │     │ total_price      │
       │    │ total        │     └──────────────────┘
       │    │ coupon_id    │
       │    │ addresses    │     ┌──────────────────┐
       │    └──────────────┘     │     coupons      │
       │                         │──────────────────│
       │    ┌──────────────┐     │ code             │
       ├───►│  wishlists   │     │ discount_type    │
       │    │──────────────│     │ discount_value   │
       │    │ user_id (FK) │     │ min_order_amount │
       │    │ product_id   │     │ max_uses         │
       │    └──────────────┘     │ used_count       │
       │                         │ expires_at       │
       │    ┌──────────────┐     │ is_active        │
       ├───►│  addresses   │     └──────────────────┘
       │    │──────────────│
       │    │ user_id (FK) │     ┌──────────────────┐
       │    │ label        │     │   cart_items      │
       │    │ line1, line2 │     │──────────────────│
       │    │ city, state  │     │ user_id (FK)     │
       │    │ postal_code  │     │ product_id (FK)  │
       │    │ country      │     │ variant_id       │
       │    │ is_default   │     │ quantity         │
       │    └──────────────┘     └──────────────────┘
       │
       └── (profiles.id = auth.users.id)
```

### Key Features
- **Row Level Security (RLS)** &mdash; Users can only access their own data
- **Auto-triggers** &mdash; Profile creation on user signup, `updated_at` timestamps
- **Indexes** &mdash; Optimized queries on slugs, category_id, user_id, order status
- **UUID primary keys** &mdash; All tables use `uuid_generate_v4()`

---

## Pages & Routes

| Route | Type | Description |
|---|---|---|
| `/` | Public | Homepage with hero, categories, products, banners |
| `/products` | Public | Product catalog with filters and search |
| `/products/[slug]` | Public | Product detail page |
| `/cart` | Public | Shopping cart |
| `/checkout` | Public | Multi-step checkout flow |
| `/login` | Public | Email + Google OAuth login |
| `/register` | Public | New account registration |
| `/forgot-password` | Public | Password recovery |
| `/auth/callback` | API | OAuth redirect handler |
| `/account` | Protected | Customer dashboard |
| `/account/orders` | Protected | Order history |
| `/account/orders/[id]` | Protected | Order detail with timeline |
| `/account/wishlist` | Protected | Saved products |
| `/account/addresses` | Protected | Shipping addresses |
| `/account/settings` | Protected | Profile settings |
| `/admin` | Protected | Admin dashboard with analytics |
| `/admin/products` | Protected | Products CRUD |
| `/admin/orders` | Protected | Orders management |
| `/admin/categories` | Protected | Categories CRUD |
| `/admin/coupons` | Protected | Coupon codes management |
| `/admin/customers` | Protected | Customer directory |

---

## Design System

### Color Palette

| Role | Color | Hex | Usage |
|---|---|---|---|
| **Primary** | Forest Green | `#1B4332` | Buttons, links, active states |
| **Accent** | Terracotta | `#E76F51` | CTAs, sale badges, highlights |
| **Background** | Warm Cream | `#FEFAE0` | Page backgrounds |
| **Foreground** | Dark | `#081C15` | Body text, headings |
| **Muted** | Sage | `#D8DAD3` | Borders, disabled states |
| **Destructive** | Red | `#E63946` | Errors, delete actions |

### Typography

| Element | Font | Weight |
|---|---|---|
| Headings | Plus Jakarta Sans | 700 (Bold) |
| Body Text | Plus Jakarta Sans | 400 (Regular) |
| Prices | DM Mono | 500 (Medium) |
| Buttons | Plus Jakarta Sans | 600 (Semibold) |

### Design Principles
- **Soft Minimalism** &mdash; Clean layouts with generous whitespace
- **Warm & Approachable** &mdash; Earth tones with subtle rounded corners
- **Motion** &mdash; Framer Motion for page transitions and hover effects
- **Responsive** &mdash; Mobile-first design with `sm`, `md`, `lg`, `xl` breakpoints

---

## Admin Panel

The admin panel is accessible at `/admin` and features a dedicated sidebar layout separate from the storefront.

### Dashboard
- Revenue, orders, products, and customer KPI cards with trend indicators
- Recent orders table with status badges
- Top-selling products leaderboard

### Products Management
- Searchable product table with image thumbnails
- Create/edit dialog with: name, slug, pricing, description, category selector, brand, stock, SKU, image upload area, active/featured toggles
- Inline delete with confirmation

### Orders Management
- Filterable by status (pending, confirmed, processing, shipped, delivered, cancelled)
- Order detail dialog showing line items, shipping address, and cost breakdown
- Status update dropdown

### Categories, Coupons & Customers
- Visual category cards with image overlays
- Coupon management with percentage/fixed types, usage limits, and expiry dates
- Customer directory with avatars, order counts, and lifetime spend

---

## State Management

### Cart Store (Zustand + localStorage)
```typescript
// Persisted across sessions
{
  items: CartItem[]        // Products in cart
  addItem(product, qty)    // Add or increment
  removeItem(productId)    // Remove completely
  updateQuantity(id, qty)  // Set specific quantity
  clearCart()              // Empty cart
  getTotal()               // Computed total
  getItemCount()           // Computed count
}
```

### UI Store (Zustand)
```typescript
{
  mobileMenuOpen: boolean
  searchModalOpen: boolean
  cartDrawerOpen: boolean
}
```

---

## Authentication Flow

```
User clicks Login/Register
        │
        ├── Email/Password ──► Supabase Auth ──► Redirect to /account
        │
        └── Google OAuth ──► Google Consent ──► /auth/callback ──► Exchange code
                                                                       │
                                                                       ▼
                                                              Redirect to /account
```

- **Middleware** protects `/account/*` and `/admin/*` routes
- **Profile auto-creation** via database trigger on `auth.users` insert
- **Role-based access** &mdash; `customer` or `admin` role stored in `profiles` table

---

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server (Turbopack) |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `npx tsx scripts/seed.ts` | Seed database with demo data |

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous (public) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (server-side only) |

> **Note:** Never commit `.env.local` to version control. It is already included in `.gitignore`.

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com/new)
3. Add the three environment variables in Vercel's dashboard
4. Deploy

### Other Platforms

The app can be deployed on any platform that supports Node.js 18+:
- **Netlify** &mdash; Use the Next.js adapter
- **Railway** / **Render** &mdash; Set build command to `pnpm build` and start command to `pnpm start`
- **Docker** &mdash; Use the official Next.js Dockerfile

---

## Demo Data

The seed script (`scripts/seed.ts`) populates the following:

| Table | Records | Examples |
|---|---|---|
| Categories | 6 | Electronics, Clothing, Home & Kitchen, Books, Sports, Beauty |
| Products | 8 | Wireless Headphones, Cotton T-Shirt, Smart Speaker, Running Shoes, etc. |
| Product Images | 16 | 2 images per product (primary + alternate) |
| Coupons | 3 | `WELCOME10` (10% off), `SAVE20` ($20 off), `SUMMER25` (25% off) |

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with Next.js, Supabase & Tailwind CSS
</p>
