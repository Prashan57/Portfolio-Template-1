'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ANIMATION } from '@/config/constants';

// Mock blog posts - will be replaced with API/MDX
const blogPosts = [
  {
    slug: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js 15',
    excerpt: 'Learn how to build modern web applications with the latest version of Next.js.',
    date: '2024-03-15',
    readTime: '5 min read',
    tags: ['Next.js', 'React', 'Tutorial'],
  },
  {
    slug: 'mastering-typescript',
    title: 'Mastering TypeScript for React',
    excerpt: 'Deep dive into TypeScript best practices for React applications.',
    date: '2024-03-10',
    readTime: '8 min read',
    tags: ['TypeScript', 'React', 'Best Practices'],
  },
  {
    slug: 'building-scalable-apis',
    title: 'Building Scalable APIs with Node.js',
    excerpt: 'Learn how to design and build production-ready APIs that scale.',
    date: '2024-03-05',
    readTime: '10 min read',
    tags: ['Node.js', 'API', 'Backend'],
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-950 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={ANIMATION.fadeIn.initial}
          animate={ANIMATION.fadeIn.animate}
          transition={ANIMATION.fadeIn.transition}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Blog
          </h1>
          <p className="text-xl text-slate-400">
            Thoughts on software development, tutorials, and tech insights.
          </p>
        </motion.div>

        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              className="bg-slate-900 rounded-xl p-8 border border-slate-800 hover:border-blue-500 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                <time>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h2>
              </Link>

              <p className="text-slate-300 mb-6">{post.excerpt}</p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-800 text-blue-400 text-sm rounded-full border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
