'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ImageIcon } from 'lucide-react';
import { websiteWorks } from '@/data/content';

export default function WebsiteWorksSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="website-works" className="py-12 sm:py-24 px-4 sm:px-8">
      <div className="max-w-portfolio mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="font-display font-medium text-[36px] sm:text-[54px] md:text-[62px] leading-[1em] tracking-[-0.03em] text-black">
            Website Works
          </h2>
          <p className="mt-3 font-display text-[17px] sm:text-[18px] font-light tracking-[-0.02em] text-ink-muted">
            Interactive web demos, live deployments, and open-source applications built with React, Next.js, Django, and TypeScript
          </p>
        </motion.div>

        {/* macOS Browser-Frame Cards Grid matching gobisiva21.framer.website */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {websiteWorks.map((work, index) => (
            <motion.a
              key={work.id}
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live site or repository: ${work.title}`}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: Math.min((index % 3) * 0.08, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col rounded-card bg-white border border-hairline-light shadow-browser overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-hairline"
            >
              {/* Authentic macOS Window Chrome (30px, #F2F2F2, traffic light dots) */}
              <div className="h-[30px] shrink-0 flex items-center gap-1.5 px-3 bg-surface-chrome border-b border-hairline-light">
                <span className="w-[9px] h-[9px] rounded-full bg-mac-red" aria-hidden="true" />
                <span className="w-[9px] h-[9px] rounded-full bg-mac-yellow" aria-hidden="true" />
                <span className="w-[9px] h-[9px] rounded-full bg-mac-green" aria-hidden="true" />
                <span className="ml-2.5 flex-1 max-w-[240px] h-[18px] rounded-[6px] bg-white px-2 text-[10px] font-sans text-[#666666] flex items-center truncate">
                  {work.displayUrl}
                </span>
              </div>

              {/* Viewport Frame with Smooth Vertical Hover Pan */}
              <div className="relative h-52 overflow-hidden bg-surface border-b border-hairline-light">
                {work.image ? (
                  <div className="browser-pan-inner relative w-full h-[120%]">
                    <Image
                      src={work.image}
                      alt={work.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  /* Clearly Marked Honest Placeholder for GitHub repos awaiting screenshots */
                  <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-surface-tint via-surface to-surface-muted">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-white border border-hairline-light text-[11px] font-sans font-medium text-ink-muted">
                        <ImageIcon className="w-3 h-3 text-accent-sky" aria-hidden="true" />
                        <span>Screenshot placeholder</span>
                      </span>
                      <span className="text-[11px] font-sans font-semibold text-ink-subtle">
                        GitHub Repo
                      </span>
                    </div>

                    <div>
                      <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink-deep">
                        {work.title}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {work.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-[6px] bg-white/90 border border-hairline-light text-[11px] font-sans text-ink-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Caption Footer */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-black group-hover:text-accent-sky transition-colors">
                      {work.title}
                    </h3>
                    <span className="font-sans text-[11px] font-medium text-ink-muted shrink-0">
                      {work.type}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-[14px] leading-[1.55em] text-ink-body line-clamp-2">
                    {work.summary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold text-black">
                  <span>{work.image ? 'View live site' : 'View repository'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
