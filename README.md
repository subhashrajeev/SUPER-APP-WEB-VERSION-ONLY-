# IVR Interiors - Super Web App

A comprehensive, production-grade business management solution for interior design companies. Built with Next.js 14, TypeScript, TailwindCSS, and Supabase.

## Features

This super app includes 27+ integrated modules:

### Core Business Management
1. **Lead CRM** - Complete lead pipeline management with status tracking
2. **Quotation Builder** - Professional quotations with PDF export
3. **Project Tracking** - Timeline-based project management with progress tracking
4. **Inventory Management** - Stock tracking with low-stock alerts
5. **Site Measurement** - Photo annotation and measurement tools
6. **Digital Catalog** - Materials and products catalog with search/filter

### Financial Management
7. **Agreements & E-Sign** - Digital agreements with electronic signatures
8. **Invoice Builder** - Professional invoicing with GST calculations
9. **Payment Tracker** - Payment milestones and tracking
10. **EMI Planner** - Installment planning and tracking
11. **Purchase Orders** - Vendor purchase order management

### Operations
12. **Staff/Task Manager** - Task assignment and tracking
13. **Appointment Scheduler** - Calendar-based appointment management
14. **Route Optimizer** - AI-powered route planning for site visits
15. **Service Tickets** - Warranty and service request management
16. **Attendance** - Daily attendance and work logs
17. **Daily Route Planner** - Optimized daily routes for technicians

### Vendor & Supply Chain
18. **Vendor Management** - Supplier database and relationship management
19. **Material Price Tracker** - Track material prices over time

### Marketing & Sales
20. **AI Social Media Generator** - AI-powered content creation for social media
21. **Cost Estimator** - Quick kitchen/wardrobe/home interior estimates
22. **Client Onboarding Portal** - Shareable client portals with tokens

### Visual Tools
23. **Before/After Slider** - Create comparison sliders and slideshows
24. **Virtual Showroom** - Gallery with lightbox for showcasing work
25. **3D Model Viewer** - View GLB/OBJ 3D models of designs
26. **AR Room Measurement** - WebXR-based AR measurement POC
27. **Floor Plan Estimator** - Upload floor plans and generate estimates

### Analytics & Insights
28. **Marketing Dashboard** - Analytics and insights
29. **Notifications Center** - Unified notification system

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **State Management**: React Query
- **Animations**: Framer Motion
- **3D Rendering**: React Three Fiber
- **AR**: WebXR
- **PWA**: next-pwa with offline support
- **PDF Generation**: jsPDF
- **Maps**: Mapbox GL / Google Maps
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Supabase account (free tier works)
- Optional: Mapbox or Google Maps API key
- Optional: OpenAI API key (for AI social media content)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/ivr-interiors-super-app.git
cd ivr-interiors-super-app
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required environment variables:

```env
# Supabase (Required)
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Maps (Optional - choose one)
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your-mapbox-token
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-key

# AI (Optional)
OPENAI_API_KEY=your-openai-api-key

# WhatsApp (Optional)
WHATSAPP_BUSINESS_PHONE_ID=your-phone-id
WHATSAPP_BUSINESS_ACCESS_TOKEN=your-access-token
```

4. **Set up Supabase**

a. Create a new Supabase project at https://supabase.com

b. Run the database migrations:

Go to your Supabase project dashboard → SQL Editor → New query, then copy and paste the contents of `supabase/migrations/001_initial_schema.sql` and execute it.

c. Set up Storage buckets:

- Go to Storage → Create new bucket: `project-images` (public)
- Create new bucket: `measurements` (public)
- Create new bucket: `documents` (private)
- Create new bucket: `3d-models` (public)

d. Configure Auth (optional):

- Go to Authentication → Providers
- Enable Email provider
- Optional: Enable Google, Facebook, etc.

5. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                      # Next.js 14 App Router pages
│   ├── (auth)/              # Authentication pages
│   ├── page.tsx             # Dashboard (home)
│   ├── leads/               # Lead CRM
│   ├── quotation/           # Quotation builder
│   ├── projects/            # Project management
│   ├── inventory/           # Inventory management
│   ├── measurements/        # Site measurements
│   ├── catalog/             # Materials catalog
│   ├── agreements/          # Agreements & e-sign
│   ├── invoices/            # Invoice management
│   ├── staff/               # Staff & task management
│   ├── appointments/        # Appointment scheduler
│   ├── routes/              # Route optimizer
│   ├── service/             # Service tickets
│   ├── payments/            # Payment tracking
│   ├── vendors/             # Vendor management
│   ├── social/              # AI social media
│   ├── estimate/            # Cost estimator
│   ├── beforeafter/         # Before/after tool
│   ├── floorplan/           # Floor plan estimator
│   ├── onboarding/          # Client onboarding
│   ├── pricing/             # Price tracker
│   ├── showroom/            # Virtual showroom
│   ├── attendance/          # Attendance tracking
│   ├── 3d/                  # 3D model viewer
│   ├── ar/                  # AR measurement
│   ├── analytics/           # Analytics dashboard
│   ├── purchase-orders/     # Purchase orders
│   ├── daily-routes/        # Daily route planner
│   ├── notifications/       # Notifications center
│   └── settings/            # App settings
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── layout/              # Layout components
│   ├── forms/               # Form components
│   └── modules/             # Feature-specific components
├── lib/                     # Utility libraries
│   ├── supabase/            # Supabase client & helpers
│   ├── utils/               # Utility functions
│   ├── hooks/               # Custom React hooks
│   └── actions/             # Server actions
├── types/                   # TypeScript type definitions
├── public/                  # Static assets
│   ├── icons/               # PWA icons
│   ├── images/              # Images
│   └── models/              # 3D models
├── supabase/                # Supabase configuration
│   └── migrations/          # Database migrations
└── styles/                  # Global styles
```

## PWA Installation

This app is a Progressive Web App (PWA) and can be installed on Android devices:

1. Open the app in Chrome on Android
2. Tap the menu (three dots)
3. Select "Add to Home Screen" or "Install App"
4. The app will be installed on your home screen like a native app

Features:
- Works offline (cached pages and assets)
- Push notifications support
- Home screen installation
- Full-screen experience

## Database Schema

The app uses a comprehensive PostgreSQL schema with the following main tables:

- `users` - User profiles and roles
- `clients` - Client information
- `leads` - Lead pipeline
- `quotations` - Quotations and items
- `projects` - Projects and logs
- `tasks` - Task management
- `inventory_items` - Inventory tracking
- `stock_movements` - Stock in/out logs
- `measurements` - Site measurements
- `catalog_items` - Product catalog
- `agreements` - Legal agreements
- `invoices` - Invoices
- `payments` - Payment tracking
- `emi_plans` - EMI/installment plans
- `vendors` - Vendor management
- `vendor_prices` - Price tracking
- `purchase_orders` - Purchase orders
- `service_tickets` - Service requests
- `service_logs` - Service work logs
- `attendance` - Staff attendance
- `appointments` - Appointments
- `notifications` - Notification system
- `analytics_events` - Analytics tracking
- `routes` - Route optimization

See `supabase/migrations/001_initial_schema.sql` for the complete schema.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

Vercel will automatically configure:
- Next.js optimizations
- Edge functions
- CDN caching
- Automatic HTTPS

### Environment Variables for Production

Make sure to set all required environment variables in your Vercel project settings:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- NEXT_PUBLIC_APP_URL (your Vercel domain)
- All optional API keys

## Mobile-First Design

This app is designed **mobile-first** with senior-friendly UI:

- **Large touch targets** (minimum 52px, recommended 64px)
- **Large readable fonts** (base 18px, increased from standard 16px)
- **High contrast** colors for better readability
- **Simple navigation** with bottom nav bar
- **Minimal steps** to complete actions
- **Clear visual hierarchy**
- **Generous spacing** and padding
- **Big icons and labels**
- **No clutter** - one main action per screen

## Key Features for Senior Users

1. **Bottom Navigation** - Easy thumb reach on mobile devices
2. **Large Buttons** - All interactive elements are 52px or larger
3. **Simple Flows** - Maximum 3 steps for any action
4. **Clear Labels** - No jargon, simple language
5. **Visual Feedback** - Clear states for all interactions
6. **WhatsApp Integration** - Familiar communication tool
7. **Voice Input** - For measurements and notes
8. **Offline Mode** - Works without internet

## Development

### Running Tests

```bash
npm run test
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Building for Production

```bash
npm run build
npm start
```

## Customization

### Theme Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
colors: {
  primary: {
    // Your brand colors
  },
  secondary: {
    // Your accent colors
  },
}
```

### Adding New Modules

1. Create a new page in `app/[module-name]/page.tsx`
2. Add route to navigation in `components/layout/BottomNav.tsx`
3. Add quick action to dashboard in `app/page.tsx`
4. Create database tables if needed in `supabase/migrations/`

## Troubleshooting

### Common Issues

**Issue**: Supabase connection error
**Solution**: Check your environment variables and Supabase project status

**Issue**: PWA not installing
**Solution**: Make sure you're using HTTPS (localhost is fine for development)

**Issue**: Images not loading
**Solution**: Check Supabase Storage bucket permissions (should be public)

**Issue**: Build errors
**Solution**: Run `npm run type-check` to identify TypeScript errors

### Getting Help

- Check the [Next.js documentation](https://nextjs.org/docs)
- Check the [Supabase documentation](https://supabase.com/docs)
- Open an issue on GitHub

## Performance Optimization

- **Code Splitting**: Automatic with Next.js App Router
- **Image Optimization**: Use Next.js Image component
- **Lazy Loading**: Components loaded on demand
- **Caching**: PWA caches static assets
- **CDN**: Deployed on Vercel's edge network
- **Database Indexes**: All frequently queried fields indexed

## Security

- **Row Level Security (RLS)**: Enabled on all Supabase tables
- **Authentication**: Supabase Auth with JWT
- **API Routes**: Server-side validation
- **Input Sanitization**: All user inputs validated
- **HTTPS Only**: Enforced in production
- **Environment Variables**: Secrets never exposed to client

## Browser Support

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅

## License

MIT License - feel free to use this for your business!

## Credits

Built with ❤️ for interior design businesses by the IVR Interiors team.

## Support

For support, email support@ivrinteriors.com or open an issue on GitHub.

---

**Version**: 1.0.0
**Last Updated**: January 2024
**Author**: IVR Interiors Development Team
