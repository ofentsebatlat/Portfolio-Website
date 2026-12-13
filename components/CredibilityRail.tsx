'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { credibilityRail } from '@/data/content';

export default function CredibilityRail() {
  const prefersReducedMotion = useReducedMotion();
  const marqueeItems = [...credibilityRail.items, ...credibilityRail.items];

  return (
    <section
      aria-label="Technologies and GitHub summary"
      className="py-10 sm:py-14 px-5 sm:px-8"
    >
      <div className="max-w-portfolio mx-auto">
        <p className="text-center font-display text-sm font-medium tracking-[-0.01em] text-ink-muted mb-6">
          {credibilityRail.heading}
        </p>

        {/* Smooth infinite horizontal technology rail */}
        <div
          className="relative overflow-hidden py-4 border-y border-hairline-light"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div className="animate-marquee items-center gap-10 pr-10">
            {marqueeItems.map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="font-display text-[17px] sm:text-[19px] font-medium tracking-[-0.02em] text-ink-secondary/75 hover:text-black transition-colors whitespace-nowrap select-none"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Editorial Highlight Callout Card matching the Framer banner below brandrail */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-card border border-hairline bg-surface-tint px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <p className="max-w-2xl font-display text-[22px] sm:text-[28px] font-medium leading-[1.25em] tracking-[-0.03em] text-ink-deep">
            &ldquo;{credibilityRail.bannerHighlight}&rdquo;
          </p>

          <a
            href={credibilityRail.bannerCtaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-3 rounded-pill bg-black text-white font-display text-sm font-medium whitespace-nowrap hover:bg-accent-navy transition-colors"
          >
            <span>{credibilityRail.bannerCtaLabel}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
