# 🔧 Fix NextAuth Error - Environment Setup

## The Error You're Seeing

```
[next-auth][error][CLIENT_FETCH_ERROR]
"The string did not match the expected pattern."
```

This happens because NextAuth needs environment variables configured.

## Quick Fix (2 minutes)

### Step 1: Create `.env.local` file

In the `frontend` folder, create a file named `.env.local` with this content:

```bash
# API
NEXT_PUBLIC_API_URL=http://localhost:3001

# Supabase (Optional for now - can add later)
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder-key

# NextAuth (Required)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=development-secret-key-change-in-production

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Step 2: Restart Frontend Server

```bash
# Stop the current server (Ctrl+C in terminal)
# Then restart:
cd frontend
npm run dev
```

## Generate Proper Secret (Optional)

For production, generate a secure secret:

```bash
openssl rand -base64 32
```

Then replace `development-secret-key-change-in-production` with the generated value.

## Alternative: Disable NextAuth Temporarily

If you want to run without authentication for now, you can comment out NextAuth in the layout.

Edit `frontend/src/app/layout.tsx` and remove/comment the SessionProvider:

```typescript
// Remove this import
// import { SessionProvider } from 'next-auth/react';

// And change Providers.tsx to not use SessionProvider
```

## Full Environment Template

Here's the complete `.env.local` template:

```bash
# ============================================
# FRONTEND ENVIRONMENT VARIABLES
# ============================================

# API Backend URL
NEXT_PUBLIC_API_URL=http://localhost:3001

# Supabase Configuration (Get from supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here-use-openssl-rand-base64-32

# Google Analytics (Optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## After Creating .env.local

1. ✅ Save the file
2. ✅ Restart the frontend server
3. ✅ Refresh your browser
4. ✅ Error should be gone!

## Still Having Issues?

The app will work fine without Supabase for now. Just make sure you have:
- ✅ `NEXTAUTH_URL=http://localhost:3000`
- ✅ `NEXTAUTH_SECRET=any-string-here`

These two are required for NextAuth to work.
