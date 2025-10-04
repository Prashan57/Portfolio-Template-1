# 🚀 Quick Setup Guide

Follow these steps to get your portfolio up and running in minutes.

## Step 1: Supabase Setup (5 minutes)

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Click "New Project"
   - Choose organization and project name
   - Set a strong database password
   - Select region closest to your users
   - Wait for project to initialize (~2 minutes)

2. **Run Database Schema**
   - In Supabase dashboard, go to SQL Editor
   - Click "New Query"
   - Copy entire contents of `backend/supabase-schema.sql`
   - Paste and click "Run"
   - Verify tables created in Table Editor

3. **Get API Keys**
   - Go to Settings > API
   - Copy `Project URL` (SUPABASE_URL)
   - Copy `anon public` key (SUPABASE_ANON_KEY)
   - Copy `service_role` key (SUPABASE_SERVICE_ROLE_KEY) - **Keep this secret!**

## Step 2: Environment Configuration (3 minutes)

### Frontend Environment

Create `frontend/.env.local`:

```env
# API
NEXT_PUBLIC_API_URL=http://localhost:3001

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=run-this-command-openssl-rand-base64-32

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Backend Environment

Create `backend/.env`:

```env
# Supabase
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# JWT
JWT_SECRET=run-this-command-openssl-rand-base64-32

# CORS
CORS_ORIGIN=http://localhost:3000

# Server
PORT=3001

# Mailtrap (optional - for contact form emails)
MAILTRAP_TOKEN=your-mailtrap-token
CONTACT_EMAIL=your.email@example.com
```

**Generate Secrets:**
```bash
# For NEXTAUTH_SECRET and JWT_SECRET
openssl rand -base64 32
```

## Step 3: Install Dependencies (2 minutes)

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install

# Dashboard (optional)
cd ../dashboard
npm install
```

## Step 4: Customize Your Portfolio (5 minutes)

Edit `frontend/src/config/constants.ts`:

```typescript
export const BRAND = {
  name: 'Your Name',                    // ← Change this
  tagline: 'Full-Stack Developer',      // ← Change this
  description: 'Your description...',   // ← Change this
  email: 'your.email@example.com',      // ← Change this
  phone: '+1 (555) 123-4567',           // ← Change this
  location: 'Your City, Country',       // ← Change this
  resumeUrl: 'https://overleaf.com/read/xxx', // ← Add your resume link
  cvDownloadUrl: '/cv.pdf',             // ← Add CV to public/cv.pdf
};

export const SOCIAL_LINKS = {
  github: 'https://github.com/yourusername',     // ← Change
  linkedin: 'https://linkedin.com/in/yourname',  // ← Change
  twitter: 'https://twitter.com/yourhandle',     // ← Change
  portfolio: 'https://yourportfolio.com',        // ← Change
};

export const THEME = {
  colors: {
    primary: '#3B82F6',    // ← Customize colors
    secondary: '#8B5CF6',
    accent: '#F59E0B',
    // ... more colors
  },
};
```

## Step 5: Add Your Content (10 minutes)

### Add Your CV/Resume
```bash
# Place your CV in the frontend public folder
cp ~/Downloads/your-cv.pdf frontend/public/cv.pdf
```

### Add Your Logo (optional)
```bash
cp ~/Downloads/your-logo.png frontend/public/logo.png
```

### Add Projects via Supabase

Go to Supabase > Table Editor > `projects` table and add rows:

| Field | Example |
|-------|---------|
| title | "E-Commerce Platform" |
| slug | "ecommerce-platform" |
| description | "Full-stack shopping site..." |
| tags | ["Next.js", "Node.js"] |
| demo_url | "https://demo.example.com" |
| github_url | "https://github.com/user/repo" |
| featured | true |

## Step 6: Run Development Servers (1 minute)

Open 2 terminals:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend running at http://localhost:3001

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend running at http://localhost:3000

## Step 7: Test Your Portfolio

Visit http://localhost:3000 and check:

- ✅ Home page loads with your name
- ✅ Navigation works
- ✅ Projects page shows (even if empty)
- ✅ About page displays skills
- ✅ Contact form is visible
- ✅ Game loads and is playable

## Optional: Setup Analytics

### Google Analytics

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get Measurement ID (format: G-XXXXXXXXXX)
3. Add to `frontend/.env.local`:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

### Mailtrap (Contact Form Emails)

1. Sign up at [mailtrap.io](https://mailtrap.io)
2. Create inbox
3. Get API token
4. Add to `backend/.env`:
   ```env
   MAILTRAP_TOKEN=your-token-here
   CONTACT_EMAIL=your.email@example.com
   ```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Supabase Connection Error
- Verify SUPABASE_URL and keys are correct
- Check if Supabase project is active
- Ensure RLS policies are set (schema handles this)

### Frontend Can't Reach Backend
- Ensure backend is running on port 3001
- Check NEXT_PUBLIC_API_URL in frontend .env.local
- Verify CORS_ORIGIN in backend .env

### Build Errors
```bash
# Clear caches and reinstall
rm -rf node_modules .next
npm install
```

## Next Steps

1. **Add Real Projects**: Update Supabase `projects` table
2. **Write Blog Posts**: Add to `blogs` table or create MDX files
3. **Customize Theme**: Edit colors in `constants.ts`
4. **Deploy**: See DEPLOYMENT.md for production setup

## Need Help?

- 📖 Read the full [README.md](./README.md)
- 🚀 Check [DEPLOYMENT.md](./DEPLOYMENT.md) for production setup
- 🐛 Open an issue on GitHub
- 📧 Email: your.email@example.com

---

**Estimated Total Setup Time: ~25 minutes**

Once complete, you'll have a fully functional, production-ready portfolio! 🎉
