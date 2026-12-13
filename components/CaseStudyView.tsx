'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import type { SelectedProject } from '@/data/content';
import FooterSection from '@/components/FooterSection';

interface CaseStudyViewProps {
  project: SelectedProject;
  nextProject: SelectedProject;
}

export default function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <main>
      <article className="pt-10 sm:pt-20 pb-8 px-4 sm:px-8">
        <div className="max-w-portfolio mx-auto">
          {/* Back Link */}
          <motion.div {...fadeUp(0)}>
            <Link
              href="/#work-showcase"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-pill border border-hairline text-sm font-display font-medium text-ink-secondary hover:border-black hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Selected Works</span>
            </Link>
          </motion.div>

          {/* Header Block matching gobisiva21 case study page */}
          <motion.header {...fadeUp(0.06)} className="mt-8 sm:mt-10 max-w-4xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-pill bg-surface-tint border border-hairline-light font-sans text-xs font-semibold text-ink-secondary">
              <span>Engineering Case Study</span>
              <span aria-hidden="true">&bull;</span>
              <span className="text-accent-sky">{project.category}</span>
            </p>

            <h1 className="mt-5 font-display font-medium text-[38px] sm:text-[56px] md:text-[64px] leading-[1.04em] tracking-[-0.03em] text-black">
              {project.title}
            </h1>

            <p className="mt-4 font-display text-[19px] sm:text-[22px] font-light leading-[1.45em] tracking-[-0.02em] text-ink-body">
              {project.subtitle}
            </p>

            {/* Primary Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-black text-white font-display text-sm font-medium hover:bg-ink-secondary transition-colors"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-pill border border-hairline text-black font-display text-sm font-medium hover:border-black hover:bg-surface transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            </div>
          </motion.header>

          {/* 3-Column Metadata Strip (Role | Scope | Timeline) */}
          <motion.div
            {...fadeUp(0.14)}
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-hairline"
          >
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Role
              </p>
              <p className="mt-1.5 font-display text-[16px] font-medium text-black">
                {project.role}
              </p>
            </div>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Scope
              </p>
              <p className="mt-1.5 font-display text-[16px] font-medium text-black">
                {project.scope}
              </p>
            </div>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Timeline
              </p>
              <p className="mt-1.5 font-display text-[16px] font-medium text-black">
                {project.timeline}
              </p>
            </div>
          </motion.div>

          {/* Hero Showcase Image */}
          <motion.div
            {...fadeUp(0.2)}
            className="mt-10 rounded-card border border-hairline bg-surface p-4 sm:p-8"
          >
            <div className="relative w-full aspect-[16/10] rounded-panel overflow-hidden bg-surface-muted border border-hairline-light">
              <Image
                src={project.coverImage}
                alt={project.coverAlt}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1136px"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Overview & Problem/Challenge */}
          <section className="mt-16 max-w-4xl">
            <h2 className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-black">
              Overview
            </h2>
            <p className="mt-4 font-display text-[17px] sm:text-[18px] leading-[1.7em] text-ink-body">
              {project.caseStudy.overview}
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-panel border border-hairline bg-surface/60 p-6 sm:p-7">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-black">
                  The Reality &amp; Problem
                </h3>
                <p className="mt-3 font-display text-[15px] sm:text-[16px] leading-[1.65em] text-ink-body">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="rounded-panel border border-hairline bg-surface-tint p-6 sm:p-7">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-black">
                  The Engineering Challenge
                </h3>
                <p className="mt-3 font-display text-[15px] sm:text-[16px] leading-[1.65em] text-ink-body">
                  {project.caseStudy.challenge}
                </p>
              </div>
            </div>
          </section>

          {/* Solution Journey — Step 1, Step 2, Step 3 */}
          <section className="mt-16 sm:mt-20">
            <h2 className="font-display text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-black">
              The Solution Journey
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.caseStudy.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-panel border border-hairline bg-white p-6 flex flex-col gap-4"
                >
                  <span className="font-sans text-xs font-bold tracking-widest text-accent-sky">
                    STEP {step.stepNumber}
                  </span>
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] leading-[1.25em] text-black">
                    {step.heading}
                  </h3>
                  <div className="space-y-3 text-[15px] font-display leading-[1.6em]">
                    <p className="text-ink-muted">
                      <strong className="font-semibold text-ink-secondary">Context: </strong>
                      {step.context}
                    </p>
                    <p className="text-ink-body">
                      <strong className="font-semibold text-black">Implementation: </strong>
                      {step.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stack, Outcome & Takeaway */}
          <section className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-panel border border-hairline bg-surface p-6 sm:p-7">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-black">
                Tools &amp; Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.caseStudy.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-pill bg-black text-white font-display text-[13px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-hairline grid grid-cols-2 gap-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-[22px] font-semibold text-black">
                      {metric.value}
                    </p>
                    <p className="text-xs font-sans text-ink-muted mt-0.5">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-panel border border-hairline bg-white p-6 sm:p-7">
                <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-black">
                  Outcome &amp; Results
                </h2>
                <p className="mt-3 font-display text-[16px] leading-[1.65em] text-ink-body">
                  {project.caseStudy.outcome}
                </p>
              </div>

              <div className="rounded-panel border border-hairline bg-surface-tint p-6 sm:p-7">
                <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-black">
                  What This Project Taught Me
                </h2>
                <p className="mt-3 font-display text-[16px] leading-[1.65em] text-ink-body">
                  {project.caseStudy.takeaway}
                </p>
              </div>
            </div>
          </section>

          {/* Next Case Study Navigation */}
          <div className="mt-16 pt-10 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-ink-muted">
                Next Project
              </p>
              <p className="mt-1 font-display text-[24px] font-semibold tracking-[-0.02em] text-black">
                {nextProject.title}
              </p>
            </div>
            <Link
              href={`/work/${nextProject.slug}`}
              className="inline-flex items-center gap-2 self-start sm:self-auto px-6 py-3 rounded-pill bg-black text-white font-display text-sm font-medium hover:bg-ink-secondary transition-colors"
            >
              <span>Read case study</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <FooterSection />
    </main>
  );
}
