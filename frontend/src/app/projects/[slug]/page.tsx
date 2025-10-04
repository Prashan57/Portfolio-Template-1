'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ANIMATION } from '@/config/constants';
import { use } from 'react';

// Mock data - will be replaced with API calls
const getProjectBySlug = (slug: string) => {
  const projects: Record<string, { title: string; description: string; longDescription: string; tags: string[]; demoUrl: string; githubUrl: string; images: string[] }> = {
    'ecommerce-platform': {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      longDescription: `
        This comprehensive e-commerce platform was built from the ground up using modern web technologies.
        It features a responsive design, secure payment processing, real-time inventory tracking, and a powerful admin dashboard.
        
        Key features include:
        - User authentication and authorization
        - Product catalog with search and filters
        - Shopping cart and checkout flow
        - Stripe payment integration
        - Order management system
        - Admin dashboard for inventory and analytics
      `,
      tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
      demoUrl: 'https://demo.example.com',
      githubUrl: 'https://github.com/username/project',
      images: ['/projects/ecommerce-1.jpg', '/projects/ecommerce-2.jpg'],
    },
  };

  return projects[slug] || null;
};

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-blue-400 hover:text-blue-300">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={ANIMATION.fadeIn.initial}
          animate={ANIMATION.fadeIn.animate}
          transition={ANIMATION.fadeIn.transition}
        >
          {/* Back Button */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>

          {/* Project Header */}
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {project.title}
          </h1>

          <p className="text-xl text-slate-400 mb-8">{project.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-4 py-2 bg-slate-900 text-blue-400 rounded-lg border border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-12">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all"
            >
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold transition-all border border-slate-800"
            >
              View Code
            </a>
          </div>

          {/* Project Images */}
          <div className="mb-12">
            <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4">
              <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
                Project Screenshot
              </div>
            </div>
          </div>

          {/* Long Description */}
          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-bold text-white mb-4">About This Project</h2>
            <div className="text-slate-300 whitespace-pre-line leading-relaxed">
              {project.longDescription}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
