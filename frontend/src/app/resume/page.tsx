'use client';

import { motion } from 'framer-motion';
import { BRAND, ANIMATION } from '@/config/constants';

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-slate-950 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={ANIMATION.fadeIn.initial}
          animate={ANIMATION.fadeIn.animate}
          transition={ANIMATION.fadeIn.transition}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Resume
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            View my professional experience and qualifications
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={BRAND.cvDownloadUrl}
              download
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/50 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </a>
            <a
              href={BRAND.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 border border-slate-700 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View on Overleaf
            </a>
          </div>
        </motion.div>

        {/* Resume Embed */}
        <motion.div
          className="max-w-5xl mx-auto bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="aspect-[8.5/11] bg-white">
            {/* Embed iframe for resume */}
            <iframe
              src={BRAND.resumeUrl}
              className="w-full h-full"
              title="Resume"
            />
          </div>
        </motion.div>

        {/* Alternative: If Overleaf embed doesn't work, show message */}
        <motion.div
          className="text-center mt-8 text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>
            If the resume doesn&apos;t load, please{' '}
            <a href={BRAND.cvDownloadUrl} download className="text-blue-400 hover:text-blue-300 underline">
              download the PDF
            </a>{' '}
            or{' '}
            <a href={BRAND.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
              view on Overleaf
            </a>
            .
          </p>
        </motion.div>
      </div>
    </div>
  );
}
