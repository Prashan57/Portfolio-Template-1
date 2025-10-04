'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ANIMATION } from '@/config/constants';
import { use } from 'react';

// Mock blog content - will be replaced with MDX
const getBlogPost = (slug: string) => {
  const posts: Record<string, { title: string; date: string; readTime: string; tags: string[]; content: string }> = {
    'getting-started-with-nextjs': {
      title: 'Getting Started with Next.js 15',
      date: '2024-03-15',
      readTime: '5 min read',
      tags: ['Next.js', 'React', 'Tutorial'],
      content: `
# Getting Started with Next.js 15

Next.js 15 brings exciting new features and improvements to the React framework.

## Key Features

- **Turbopack**: Faster builds and hot module replacement
- **Server Actions**: Simplified server-side mutations
- **Improved TypeScript Support**: Better type inference

## Installation

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

## Creating Your First Page

Next.js uses file-based routing. Create a new file in the \`app\` directory:

\`\`\`tsx
export default function Page() {
  return <h1>Hello, Next.js!</h1>
}
\`\`\`

## Conclusion

Next.js 15 makes it easier than ever to build modern web applications.
      `,
    },
  };

  return posts[slug] || null;
};

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-blue-400 hover:text-blue-300">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-20">
      <article className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={ANIMATION.fadeIn.initial}
          animate={ANIMATION.fadeIn.animate}
          transition={ANIMATION.fadeIn.transition}
        >
          {/* Back Button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          {/* Post Header */}
          <h1 className="text-5xl font-bold mb-6 text-white">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-slate-400 mb-8">
            <time>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-4 py-2 bg-slate-900 text-blue-400 rounded-lg border border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Post Content */}
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="text-slate-300 whitespace-pre-line leading-relaxed">
              {post.content}
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
