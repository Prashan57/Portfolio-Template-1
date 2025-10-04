# ⚡ Quick Start - Get Running in 5 Minutes

## Prerequisites Check
```bash
node --version  # Should be 18+
npm --version   # Should be 9+
```

## 1. Install Dependencies (2 min)
```bash
# From project root
cd frontend && npm install
cd ../backend && npm install
```

## 2. Create Environment Files (1 min)

### Frontend `.env.local`
```bash
cd frontend
cat > .env.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=temp-secret-for-dev
NEXT_PUBLIC_SITE_URL=http://localhost:3000
EOF
```

### Backend `.env`
```bash
cd ../backend
cat > .env << 'EOF'
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=temp-secret-for-dev
CORS_ORIGIN=http://localhost:3000
PORT=3001
EOF
```

## 3. Setup Supabase (Optional for now)
You can skip this initially and add it later. The app will run without it, but database features won't work.

See [SETUP.md](./SETUP.md) for full Supabase setup.

## 4. Start Development Servers (1 min)

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
✅ Backend running at http://localhost:3001

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend running at http://localhost:3000

## 5. Open Browser
Visit: **http://localhost:3000**

You should see your portfolio homepage! 🎉

## What Works Without Supabase
- ✅ Homepage with animations
- ✅ All navigation
- ✅ About page
- ✅ Projects page (with mock data)
- ✅ Blog page (with mock data)
- ✅ Resume page
- ✅ Contact form UI
- ✅ Game (scores won't persist)
- ✅ All animations and UI

## What Needs Supabase
- ❌ Saving game scores to leaderboard
- ❌ Storing contact form submissions
- ❌ Real projects from database
- ❌ Real blog posts from database
- ❌ Analytics tracking

## Next Steps

### Immediate
1. **Customize branding**: Edit `frontend/src/config/constants.ts`
2. **Add your CV**: Place `cv.pdf` in `frontend/public/`
3. **Update social links**: In `constants.ts`

### Soon
4. **Setup Supabase**: Follow [SETUP.md](./SETUP.md) (15 min)
5. **Add real content**: Projects, blog posts
6. **Deploy**: Follow [DEPLOYMENT.md](./DEPLOYMENT.md)

## Troubleshooting

### Port Already in Use
```bash
# Kill port 3000
lsof -ti:3000 | xargs kill -9

# Kill port 3001
lsof -ti:3001 | xargs kill -9
```

### Build Errors
```bash
# Clean and reinstall
rm -rf node_modules .next
npm install
```

### Can't Connect to Backend
- Ensure backend is running on port 3001
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`

## Development Tips

### Hot Reload
Both servers support hot reload - just save your files!

### View Logs
- Frontend: Check terminal running `npm run dev`
- Backend: Check terminal running backend
- Browser: Open DevTools Console (F12)

### Test Build
```bash
cd frontend
npm run build
```

### Code Quality
```bash
# Lint
npm run lint

# Format (if Prettier configured)
npm run format
```

## File Structure Quick Reference
```
frontend/src/
├── app/              # Pages (Next.js App Router)
├── components/       # Reusable components
├── config/          # constants.ts ← Edit this!
├── store/           # Redux state
└── providers/       # Context providers

backend/src/
├── routes/          # API endpoints
├── lib/             # Utilities
└── index.ts         # Main server
```

## Key Files to Customize

1. **`frontend/src/config/constants.ts`**
   - Your name, tagline, colors
   - Social links
   - Navigation structure
   - SEO metadata

2. **`frontend/public/`**
   - Add `cv.pdf`
   - Add `logo.png`
   - Add `og-image.png`

3. **`frontend/src/app/page.tsx`**
   - Homepage content
   - Featured projects

## Common Tasks

### Add a New Page
```bash
# Create new page
touch frontend/src/app/newpage/page.tsx

# Add to navigation in constants.ts
# NAVIGATION.main array
```

### Change Colors
Edit `frontend/src/config/constants.ts`:
```typescript
export const THEME = {
  colors: {
    primary: '#YOUR_COLOR',
    secondary: '#YOUR_COLOR',
    // ...
  },
};
```

### Add Project (Mock Data)
Edit `frontend/src/app/projects/page.tsx` - add to `projects` array

## Resources

- 📖 [Full Setup Guide](./SETUP.md) - Complete setup with Supabase
- 🚀 [Deployment Guide](./DEPLOYMENT.md) - Deploy to production
- 📋 [Project Summary](./PROJECT_SUMMARY.md) - What was built
- 📚 [README](./README.md) - Full documentation

## Support

Having issues? Check:
1. Node version (18+)
2. Ports 3000 and 3001 are free
3. Environment variables are set
4. Both servers are running

Still stuck? Open an issue on GitHub!

---

**You're all set! Start customizing your portfolio!** 🚀
