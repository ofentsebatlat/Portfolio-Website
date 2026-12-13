'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Check,
  ArrowUpRight,
  Download,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '@/data/content';

export default function FooterSection() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mt-16 sm:mt-24 bg-ink-dark text-white rounded-t-[28px] sm:rounded-t-[48px] px-4 sm:px-8 pt-16 sm:pt-28 pb-28 sm:pb-32"
    >
      <div className="max-w-portfolio mx-auto">
        {/* Monumental Typographic Sign-off matching gobisiva21.framer.website */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.22em] text-white/55 mb-5">
            Let&rsquo;s build something reliable together
          </p>

          <h2 className="font-display font-extrabold text-[34px] sm:text-[56px] md:text-[64px] leading-[1.1em] tracking-[-0.03em] text-white">
            THANKS FOR
          </h2>
          <p className="mt-2 font-display font-normal text-[14px] sm:text-[22px] md:text-[26px] leading-[0.9em] tracking-[0.42em] sm:tracking-[0.92em] pl-[0.42em] sm:pl-[0.92em] text-white/90">
            THE TIME
          </p>
        </motion.div>

        {/* Direct Contact Action Row */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-pill bg-white text-black font-sans text-sm font-semibold hover:bg-surface-pill transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-accent-sky" aria-hidden="true" />
            ) : (
              <Mail className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Email copied!' : siteConfig.email}</span>
          </button>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-pill border border-hairline-dark bg-black text-white font-sans text-sm font-medium hover:border-white/40 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-accent-sky" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-pill border border-hairline-dark bg-black text-white font-sans text-sm font-medium hover:border-white/40 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-pill border border-hairline-dark bg-black text-white font-sans text-sm font-medium hover:border-white/40 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-pill border border-hairline-dark bg-black text-white font-sans text-sm font-medium hover:border-white/40 transition-colors"
          >
            <span>X</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={siteConfig.resumeUrl}
            download={siteConfig.resumeFilename}
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-pill border border-hairline-dark bg-black text-white font-sans text-sm font-medium hover:border-white/40 transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Bottom Copyright & Location Bar */}
        <div className="mt-16 pt-8 border-t border-hairline-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-white/55">
          <p>{siteConfig.location}</p>
          <p>
            All Copyrights &mdash; {siteConfig.copyrightHandle} &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
