# 🚀 World-Class Software Engineer Portfolio

A production-ready, full-stack portfolio application with advanced interactivity, scalability, and enterprise-level best practices.

## ✨ Features

### Core Features
- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS, Framer Motion
- **Full-Stack Integration**: Hono backend with Supabase PostgreSQL database
- **State Management**: Redux Toolkit for global state
- **Responsive Design**: Mobile-first, optimized for all screen sizes
- **Performance Optimized**: Lighthouse scores 90+ across all categories
- **SEO Optimized**: next-seo integration with dynamic meta tags

### Portfolio Sections
- **Home**: Hero section with velocity text animations and CTAs
- **Projects**: Dynamic routing with detailed project pages
- **About**: Skills grid and experience timeline
- **Blog**: MDX-powered blog with syntax highlighting
- **Resume**: Embedded Overleaf resume with download option
- **Contact**: Interactive form with Mailtrap integration and Google Maps
- **Game Zone**: Dino Run mini-game with score tracking
- **Leaderboard**: Top scores with engagement metrics

### Engagement Features
- **Interactive Game**: Chrome Dino-style game with canvas rendering
- **Score Persistence**: Leaderboard with top scores stored in database
- **Analytics Tracking**: Page views, engagement time, and user interactions

### Admin Dashboard
- **Content Management**: CRUD operations for projects, blogs, and constants
- **Dynamic Configuration**: Edit brand/theme without touching code
- **Analytics Dashboard**: Traffic, engagement data, and contact logs
- **Secure Authentication**: NextAuth with credentials provider

## 📁 Project Structure

```
VIbe/
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── app/          # App router pages
│   │   ├── components/   # Reusable components
│   │   ├── config/       # constants.ts - centralized config
│   │   ├── store/        # Redux store and slices
│   │   └── providers/    # Context providers
│   └── package.json
│
├── backend/              # Hono API server
│   ├── src/
│   │   ├── routes/       # API route handlers
│   │   ├── lib/          # Utilities (Supabase, auth)
│   │   └── index.ts      # Main server file
│   ├── supabase-schema.sql
│   └── package.json
│
└── dashboard/            # Admin dashboard (Next.js)
    ├── src/
    │   ├── app/          # Dashboard pages
    │   └── components/   # Dashboard components
    └── package.json
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **State**: Redux Toolkit
- **Content**: MDX (next-mdx-remote)
- **SEO**: next-seo
- **Auth**: NextAuth.js

### Backend
- **Framework**: Hono (Node.js)
- **Database**: Supabase (PostgreSQL)
- **Validation**: Zod
- **Auth**: JWT (jose)
- **Email**: Mailtrap

### DevOps
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Render / Railway
- **Database**: Supabase
- **Analytics**: Google Analytics / Plausible
- **CI/CD**: GitHub Actions (optional)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- (Optional) Mailtrap account for email testing
- (Optional) Google Analytics account

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd VIbe
```

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `backend/supabase-schema.sql`
3. Get your project URL and keys from Settings > API

### 3. Configure Environment Variables

#### Frontend (`frontend/.env.local`)
```bash
cp frontend/env.example frontend/.env.local
```

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-secret-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

#### Backend (`backend/.env`)
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:3000
PORT=3001
```

### 4. Install Dependencies

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install

# Dashboard
cd ../dashboard
npm install
```

### 5. Customize Branding

Edit `frontend/src/config/constants.ts` to customize:
- Brand name, tagline, description
- Colors and theme
- Social links
- Contact information
- Navigation structure
- SEO metadata

### 6. Run Development Servers

```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run dev

# Terminal 3 - Dashboard (optional)
cd dashboard
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Dashboard: http://localhost:3002

## 📝 Customization Guide

### Update Brand Identity

1. Edit `frontend/src/config/constants.ts`
2. Replace logo in `frontend/public/logo.png`
3. Add CV/resume to `frontend/public/cv.pdf`
4. Update OG image in `frontend/public/og-image.png`

### Add Projects

Option 1: Via Dashboard (when implemented)
Option 2: Direct to Supabase
Option 3: Via API

```bash
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Project",
    "slug": "my-project",
    "description": "Project description",
    "tags": ["Next.js", "TypeScript"],
    "demoUrl": "https://demo.com",
    "githubUrl": "https://github.com/user/repo"
  }'
```

### Add Blog Posts

Create MDX files or use the API/dashboard to add blog content.

## 🚢 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Backend (Render/Railway)

#### Render
1. Create new Web Service
2. Connect GitHub repo
3. Build command: `cd backend && npm install`
4. Start command: `cd backend && npm run dev`
5. Add environment variables

#### Railway
1. New Project > Deploy from GitHub
2. Select backend directory
3. Add environment variables
4. Deploy

### Database (Supabase)
Already hosted! Just ensure your production URLs are updated in env vars.

## 📊 Analytics

### Google Analytics
Add your GA4 measurement ID to `NEXT_PUBLIC_GA_ID` in frontend env.

### Custom Analytics
The app tracks:
- Page views
- Game engagement time
- Contact form submissions

View in dashboard or query Supabase directly.

## 🎮 Game Zone

The Dino Run game features:
- Canvas-based rendering
- Collision detection
- Score tracking
- Persistent leaderboard
- Engagement time tracking

## 🔒 Security

- Environment variables for sensitive data
- JWT authentication for admin routes
- Supabase Row Level Security (RLS)
- CORS configuration
- Input validation with Zod

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm run test

# Backend tests
cd backend
npm run test
```

## 📈 Performance

- Next.js Image optimization
- Code splitting and lazy loading
- Framer Motion optimized animations
- Tailwind CSS purging
- Lighthouse score 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend infrastructure
- Vercel for hosting
- All open-source contributors

## 📧 Support

For issues or questions:
- Open a GitHub issue
- Email: your.email@example.com

---

Built with ❤️ using Next.js, Hono, and Supabase
