/**
 * Global Constants & Configuration
 * Centralized configuration for branding, theme, SEO, and UI text.
 * Customize this file to rebrand the entire portfolio.
 */

export const BRAND = {
  name: 'Your Name',
  tagline: 'Full-Stack Software Engineer',
  description: 'Building scalable, performant, and beautiful web applications.',
  logo: '/logo.png', // Place your logo in public/
  email: 'your.email@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  resumeUrl: 'https://www.overleaf.com/read/your-resume-link', // Replace with your Overleaf public link
  cvDownloadUrl: '/cv.pdf', // Place CV in public/
} as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  twitter: 'https://twitter.com/yourusername',
  portfolio: 'https://yourportfolio.com',
} as const;

export const THEME = {
  colors: {
    primary: '#3B82F6', // Blue
    secondary: '#8B5CF6', // Purple
    accent: '#F59E0B', // Amber
    background: '#0F172A', // Dark slate
    surface: '#1E293B',
    text: '#F1F5F9',
    textMuted: '#94A3B8',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
  },
  fonts: {
    heading: 'var(--font-geist-sans)',
    body: 'var(--font-geist-sans)',
    mono: 'var(--font-geist-mono)',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },
} as const;

export const SEO = {
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description: BRAND.description,
  keywords: [
    'software engineer',
    'full-stack developer',
    'web development',
    'react',
    'next.js',
    'typescript',
    'portfolio',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SOCIAL_LINKS.portfolio,
    siteName: BRAND.name,
    images: [
      {
        url: `${SOCIAL_LINKS.portfolio}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${BRAND.name} Portfolio`,
      },
    ],
  },
  twitter: {
    handle: '@yourusername',
    site: '@yourusername',
    cardType: 'summary_large_image',
  },
} as const;

export const CONTACT = {
  email: BRAND.email,
  phone: BRAND.phone,
  location: BRAND.location,
  googleMapsUrl: 'https://maps.google.com/?q=San+Francisco,CA', // Customize
  mailtrapConfig: {
    // Configure in .env.local
    endpoint: '/api/contact',
  },
} as const;

export const NAVIGATION = {
  main: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
    { label: 'Game Zone', href: '/game' },
  ],
  footer: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Leaderboard', href: '/leaderboard' },
  ],
} as const;

export const HERO = {
  title: `Hi, I'm ${BRAND.name}`,
  subtitle: BRAND.tagline,
  description: BRAND.description,
  cta: {
    primary: { label: 'Download CV', href: BRAND.cvDownloadUrl },
    secondary: { label: 'Contact Me', href: '/contact' },
  },
  velocityText: [
    'Building Scalable Apps',
    'Crafting Beautiful UIs',
    'Solving Complex Problems',
    'Shipping Fast & Clean Code',
  ],
} as const;

export const SKILLS = {
  categories: [
    {
      title: 'Frontend',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Hono', 'PostgreSQL', 'Supabase', 'REST APIs'],
    },
    {
      title: 'DevOps & Tools',
      skills: ['Git', 'Docker', 'Vercel', 'Render', 'CI/CD'],
    },
    {
      title: 'Other',
      skills: ['Redux', 'NextAuth', 'MDX', 'SEO', 'Performance Optimization'],
    },
  ],
} as const;

export const ANALYTICS = {
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || '',
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || '',
} as const;

export const API_ENDPOINTS = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  projects: '/api/projects',
  blogs: '/api/blogs',
  constants: '/api/constants',
  analytics: '/api/analytics',
  scores: '/api/scores',
  contact: '/api/contact',
} as const;

export const GAME = {
  title: 'Dino Run',
  description: 'How long can you survive? Beat the high score!',
  leaderboardLimit: 10,
} as const;

export const ANIMATION = {
  pageTransition: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 },
  },
  slideUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  },
} as const;
