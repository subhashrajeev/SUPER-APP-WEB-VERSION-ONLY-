# 🚀 Quick Start Guide - IVR Interiors Super App

Get up and running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works perfectly)

## Step 1: Clone & Install (2 minutes)

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

## Step 2: Set Up Supabase (3 minutes)

### 2.1 Create a Supabase Project
1. Go to https://supabase.com
2. Click "New Project"
3. Enter project details and wait for setup

### 2.2 Get Your API Keys
1. Go to Project Settings → API
2. Copy `URL` and `anon public` key
3. Paste into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 2.3 Run Database Migration
1. Go to SQL Editor in Supabase Dashboard
2. Click "New Query"
3. Copy entire contents of `supabase/migrations/001_initial_schema.sql`
4. Paste and click "Run"
5. Wait for success message

### 2.4 (Optional) Add Seed Data
1. Create new query in SQL Editor
2. Copy contents of `supabase/seed.sql`
3. Run it

### 2.5 Set Up Storage Buckets
1. Go to Storage in Supabase Dashboard
2. Create these buckets:
   - `project-images` (public)
   - `measurements` (public)
   - `documents` (private)
   - `3d-models` (public)

## Step 3: Run the App! (30 seconds)

```bash
npm run dev
```

Open http://localhost:3000

🎉 **That's it! You're running!**

## What You Can Do Now

✅ Browse all 27+ modules from the dashboard
✅ Add leads and track pipeline
✅ Create quotations
✅ Manage projects
✅ Track inventory
✅ Schedule appointments
✅ Manage service tickets
✅ And much more!

## Mobile Experience

### Android Home Screen Installation:
1. Open app in Chrome on Android
2. Tap menu (⋮) → "Add to Home Screen"
3. App installs like a native app!
4. Works offline with cached data

## Default Login

**Note**: Currently there's no default user. Create one:

1. Go to Supabase Dashboard → Authentication
2. Click "Add User" → Manual
3. Enter email and password
4. Use these credentials to sign in

Or set up email/social login in Authentication settings.

## Next Steps

- Customize colors in `tailwind.config.ts`
- Add your company logo in `public/icons/`
- Configure WhatsApp Business API for notifications
- Add Google Maps or Mapbox key for route optimization
- Deploy to Vercel (one-click deploy!)

## Deployment to Production

### Vercel (Recommended - Free)

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repo
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. Click Deploy!

Done in 2 minutes! ⚡

## Troubleshooting

**Can't connect to Supabase?**
- Check your API keys in `.env.local`
- Make sure migration ran successfully

**Pages not loading?**
- Clear browser cache
- Check browser console for errors
- Ensure all dependencies installed

**PWA not installing?**
- Use HTTPS (Vercel provides this automatically)
- Chrome 90+ required

## Support

- 📖 Full docs in `README.md`
- 🐛 Issues: GitHub Issues
- 💬 Questions: Open a discussion

---

Built with ❤️ for Interior Design Businesses
