'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Home,
  Briefcase,
  User,
  Linkedin,
  Github,
  Mail,
  Check,
  Download,
} from 'lucide-react';
import { siteConfig } from '@/data/content';

interface NavItem {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  action?: 'copy-email';
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/#home', icon: Home },
  { id: 'work', label: 'Selected Works', href: '/#work-showcase', icon: Briefcase },
  { id: 'about', label: 'About Me', href: '/#aboutme', icon: User },
  { id: 'github', label: 'GitHub', href: siteConfig.githubUrl, external: true, icon: Github },
  { id: 'linkedin', label: 'LinkedIn', href: siteConfig.linkedinUrl, external: true, icon: Linkedin },
  { id: 'email', label: 'Copy Email', action: 'copy-email', icon: Mail },
];

export default function FloatingNav() {
  const [hoveredCenterX, setHoveredCenterX] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleItemEnter = (el: HTMLElement) => {
    if (!navRef.current) return;
    const navRect = navRef.current.getBoundingClientRect();
    const itemRect = el.getBoundingClientRect();
    setHoveredCenterX(itemRect.left - navRect.left + itemRect.width / 2);
  };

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
    <div
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-16px)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Copy Email Toast — appears cleanly ABOVE the bottom dock */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-[90vw] px-3.5 py-1.5 rounded-pill bg-black text-white text-xs font-sans shadow-dock border border-white/10 truncate"
          >
            Copied {siteConfig.email}
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="relative flex items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-pill bg-black shadow-dock border border-white/10"
        onMouseLeave={() => setHoveredCenterX(null)}
      >
        {/* Playful peeking dock character centered above hovered icon on pointer devices */}
        <AnimatePresence>
          {hoveredCenterX !== null && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-[37px] left-0 z-0"
              initial={{ opacity: 0, scaleY: 0.2, x: hoveredCenterX - 42 }}
              animate={{ opacity: 1, scaleY: 1, x: hoveredCenterX - 42 }}
              exit={{ opacity: 0, scaleY: 0.2 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              style={{ transformOrigin: '50% 100%' }}
            >
              <svg width="84" height="38" viewBox="0 0 136 46" className="block overflow-visible">
                <path
                  d="M 0 47 L 0 46 C 16.5 46 28.5 37.72 30 25.76 L 30 23 A 23 23 0 0 1 53 0 L 83 0 A 23 23 0 0 1 106 23 L 106 25.76 C 107.5 37.72 119.5 46 136 46 L 136 47 Z"
                  fill="#000000"
                />
                <rect x="33" y="4" width="70" height="38" rx="19" fill="#FFFFFF" />
                <ellipse cx="47" cy="30" rx="5.2" ry="2.6" fill="#FF9C9C" opacity="0.65" />
                <ellipse cx="89" cy="30" rx="5.2" ry="2.6" fill="#FF9C9C" opacity="0.65" />
                <rect x="53" y="14" width="7" height="10" rx="3.5" fill="#000000" />
                <rect x="76" y="14" width="7" height="10" rx="3.5" fill="#000000" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {NAV_ITEMS.map((item) => {
          const Icon = item.action === 'copy-email' && copied ? Check : item.icon;
          const baseClass =
            'relative z-10 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full text-white/80 hover:text-white hover:bg-white/15 active:scale-95 transition-all duration-200 shrink-0';

          if (item.action === 'copy-email') {
            return (
              <button
                key={item.id}
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={(e) => handleItemEnter(e.currentTarget)}
                aria-label={copied ? 'Email copied to clipboard' : `Copy ${siteConfig.email}`}
                title={copied ? 'Email copied!' : `Copy ${siteConfig.email}`}
                className={baseClass}
              >
                <Icon className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${copied ? 'text-accent-sky' : ''}`} />
              </button>
            );
          }

          if (item.external) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={(e) => handleItemEnter(e.currentTarget)}
                aria-label={item.label}
                title={item.label}
                className={baseClass}
              >
                <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </a>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href ?? '/'}
              onMouseEnter={(e) => handleItemEnter(e.currentTarget)}
              aria-label={item.label}
              title={item.label}
              className={baseClass}
            >
              <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </Link>
          );
        })}

        {/* Compact mobile -> full desktop white Resume pill CTA */}
        <a
          href={siteConfig.resumeUrl}
          download={siteConfig.resumeFilename}
          onMouseEnter={() => setHoveredCenterX(null)}
          className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5 ml-0.5 sm:ml-1 px-3 sm:px-5 py-2 sm:py-2.5 rounded-pill bg-white text-black font-sans text-[13px] sm:text-[15px] font-semibold leading-[1.25em] whitespace-nowrap shrink-0 hover:bg-surface-pill active:scale-95 transition-all duration-200"
        >
          <span>Resume</span>
          <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
