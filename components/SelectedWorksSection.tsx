'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { selectedWorks } from '@/data/content';

export default function SelectedWorksSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="work-showcase" className="py-12 sm:py-24 px-4 sm:px-8">
      <div className="max-w-portfolio mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="font-display font-medium text-[36px] sm:text-[52px] md:text-[56px] leading-[1em] tracking-[-0.03em] text-black">
            Selected Works
          </h2>
          <p className="mt-3 font-display text-[17px] sm:text-[18px] font-light tracking-[-0.02em] text-ink-muted">
            My recent web development, data visualization, and network engineering case studies
          </p>
        </motion.div>

        {/* Stacked Editorial Case Study Cards */}
        <div className="flex flex-col gap-8 sm:gap-10">
          {selectedWorks.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 28, scale: 0.98 }
              }
              whileInView={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 1, y: 0, scale: 1 }
              }
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.06, 0.18),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-card border border-hairline bg-white overflow-hidden transition-all duration-300 hover:border-black/40 hover:shadow-browser-hover"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Visual Preview Pane */}
                <Link
                  href={`/work/${project.slug}`}
                  className="lg:col-span-6 relative bg-surface p-5 sm:p-7 flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-hairline-light"
                  aria-label={`Read case study for ${project.title}`}
                >
                  <div className="relative w-full aspect-[4/3] rounded-panel overflow-hidden bg-surface-muted border border-hairline-light">
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>

                {/* Editorial Details Pane */}
                <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-6">
                  <div>
                    {/* Two-tone Framer Title */}
                    <h3 className="font-display text-[22px] sm:text-[24px] font-semibold leading-[1.3em] tracking-[-0.03em]">
                      <span className="text-ink-secondary">{project.title} : </span>
                      <span className="text-ink-subtle font-medium">{project.subtitle}</span>
                    </h3>

                    {/* Hairline Category Pill Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-3 py-1 rounded-tag border border-hairline bg-surface/60 font-sans text-xs font-medium text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Concise Narrative */}
                    <p className="mt-5 font-display text-[15px] sm:text-[16px] font-normal leading-[1.65em] tracking-[-0.01em] text-ink-body">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    {/* 2-Column Verified Architecture / Spec Metrics */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 py-4 sm:py-5 border-y border-hairline-light">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-display text-[18px] sm:text-[24px] font-semibold leading-[1.2em] tracking-[-0.03em] text-ink-secondary">
                            {metric.value}
                          </p>
                          <p className="mt-1 font-display text-[12px] sm:text-[14px] font-normal leading-[1.4em] text-ink-muted">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Actions Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-pill bg-black text-white font-display text-[15px] font-normal tracking-[-0.01em] leading-[1.5em] hover:bg-ink-secondary transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <span>View project</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-pill border border-hairline text-ink-secondary font-display text-[14px] font-medium hover:border-black hover:text-black transition-colors"
                        >
                          <span>Live demo</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
