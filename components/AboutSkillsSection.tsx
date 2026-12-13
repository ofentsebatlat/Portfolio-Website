'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { aboutContent, journeyItems, skillGroups, siteConfig } from '@/data/content';

export default function AboutSkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="aboutme" className="py-12 sm:py-24 px-4 sm:px-8">
      <div className="max-w-portfolio mx-auto">
        {/* Editorial About Heading matching "about (Gobisiva) me" */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display font-medium text-[36px] sm:text-[54px] md:text-[62px] leading-[1em] tracking-[-0.03em] text-black">
            {aboutContent.headingPrefix}{' '}
            <span className="font-normal text-accent-sky">{aboutContent.headingParen}</span>{' '}
            {aboutContent.headingSuffix}
          </h2>

          <p className="mt-6 max-w-3xl font-display text-[18px] sm:text-[21px] font-light leading-[1.55em] tracking-[-0.02em] text-ink-secondary">
            {aboutContent.summary}
          </p>

          {/* Verified Languages & Soft Skills Row */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {siteConfig.languages.map((lang) => (
              <span
                key={lang}
                className="px-3 py-1 rounded-pill border border-hairline bg-surface-tint font-sans text-xs font-medium text-ink-deep"
              >
                {lang}
              </span>
            ))}
            {aboutContent.softSkills.map((soft) => (
              <span
                key={soft}
                className="px-3 py-1 rounded-pill border border-hairline-light bg-surface font-sans text-xs font-normal text-ink-body"
              >
                {soft}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Education, Certification & Engineering Journey Rows */}
        <div className="mt-14 sm:mt-16">
          <h3 className="font-display text-[22px] sm:text-[24px] font-light tracking-[-0.03em] leading-[1.3em] text-ink-deep mb-6">
            {aboutContent.subtitle}
          </h3>

          <div className="border-t border-hairline">
            {journeyItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-7 border-b border-hairline grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
              >
                <div className="md:col-span-4">
                  <span className="inline-block px-2.5 py-0.5 rounded-pill bg-surface border border-hairline-light font-sans text-[11px] font-semibold uppercase tracking-wide text-ink-muted mb-2">
                    {item.type}
                  </span>
                  <p className="font-display text-[17px] font-medium tracking-[-0.02em] text-black">
                    {item.organization} &middot; {item.location}
                  </p>
                  <p className="mt-1 font-display text-[14px] font-light tracking-[-0.01em] text-ink-muted">
                    {item.role} | {item.period}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <p className="font-display text-[15px] sm:text-[16px] leading-[1.65em] text-ink-body">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="px-2.5 py-1 rounded-tag bg-surface font-sans text-xs font-medium text-ink-secondary"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Categorized Skills & Tools Matrix — Signature Black Pills + Circular Monograms */}
        <div className="mt-16 sm:mt-20">
          <h3 className="font-display text-[22px] sm:text-[24px] font-light tracking-[-0.03em] leading-[1.3em] text-ink-deep mb-4">
            Technical Skills &amp; Toolkit
          </h3>

          <div className="border-t border-hairline-light">
            {skillGroups.map((group, groupIdx) => (
              <div
                key={group.category}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 py-[22px] border-b border-hairline-light"
              >
                <motion.p
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: groupIdx * 0.04 }}
                  className="md:w-[240px] shrink-0 font-display text-[20px] sm:text-[22px] font-normal leading-[1.2em] text-black"
                >
                  {group.category}
                </motion.p>

                <div className="flex flex-wrap gap-2 flex-1 min-w-0">
                  {group.items.map((skill, chipIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                      whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(chipIdx * 0.045, 0.32),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-flex items-center gap-2 py-[6px] pl-[6px] pr-[14px] rounded-pill bg-black text-white whitespace-nowrap hover:bg-accent-navy transition-colors duration-200"
                    >
                      <span
                        aria-hidden="true"
                        className="w-[26px] h-[26px] rounded-full bg-surface-pill grid place-items-center shrink-0"
                      >
                        <span className="font-sans text-[10.4px] font-semibold leading-none text-black">
                          {skill.code}
                        </span>
                      </span>
                      <span className="font-display text-[14px] font-normal leading-[1.2em] text-white">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
