'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/content';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative pt-10 sm:pt-20 pb-14 sm:pb-24 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle radial canvas highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] -z-10"
        style={{
          background:
            'radial-gradient(55% 55% at 50% 20%, rgba(0, 180, 254, 0.09) 0%, rgba(255, 255, 255, 0) 100%)',
        }}
      />

      <div className="max-w-portfolio mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Primary Editorial Hero Column */}
          <div className="lg:col-span-8">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill border border-hairline-light bg-surface-tint text-xs font-sans font-medium text-ink-secondary mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-accent-sky animate-pulse" aria-hidden="true" />
              <span>{siteConfig.availabilityNote}</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="font-display font-medium text-[42px] sm:text-[64px] md:text-[80px] leading-[1.02em] tracking-[-0.03em] text-black"
            >
              Hi, I&rsquo;m
              <br />
              <span className="font-normal text-accent-sky">{siteConfig.fullName}</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.14)}
              className="mt-6 font-display text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] leading-[1.35em] text-ink-deep"
            >
              {siteConfig.roleLine}
            </motion.p>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-3 max-w-2xl font-display text-[16px] sm:text-[18px] font-light leading-[1.6em] tracking-[-0.01em] text-ink-body"
            >
              {siteConfig.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs matching reference pill rhythm */}
            <motion.div
              {...fadeUp(0.28)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work-showcase"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-black text-surface-muted font-display text-[15px] font-normal tracking-[-0.02em] hover:bg-ink-deep hover:text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>My works</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFilename}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-pill border border-hairline bg-white text-black font-display text-[15px] font-medium tracking-[-0.02em] hover:border-black hover:bg-surface transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>

              <a
                href="#aboutme"
                className="inline-flex items-center px-5 py-3 rounded-pill text-ink-secondary font-display text-[15px] font-medium tracking-[-0.02em] hover:text-black hover:bg-surface transition-colors duration-200"
              >
                About me
              </a>
            </motion.div>
          </div>

          {/* Circular Profile Portrait + Address Outside Below */}
          <motion.div
            {...fadeUp(0.22)}
            className="lg:col-span-4 flex flex-col items-center lg:items-end"
          >
            <div className="flex flex-col items-center text-center w-full max-w-[290px]">
              <div className="w-[clamp(168px,48vw,272px)] aspect-square rounded-full p-1.5 border border-hairline bg-white shadow-sm">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-surface-muted">
                  <Image
                    src={siteConfig.avatar}
                    alt={`Portrait of ${siteConfig.fullName}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 48vw, 272px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <address className="not-italic mt-4 flex flex-col items-center gap-1 max-w-full px-2">
                <span className="inline-flex flex-wrap items-center justify-center gap-1.5 font-sans text-xs sm:text-sm font-medium text-ink-secondary leading-snug">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-sky shrink-0" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </span>
                <span className="font-sans text-[11px] sm:text-xs font-medium text-ink-muted">
                  {siteConfig.educationBadge}
                </span>
              </address>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
