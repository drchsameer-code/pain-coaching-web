"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { CONFIG_LINKS } from '../data/coachingData';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-xl border-b border-[var(--color-line)] w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between gap-4">
        
        {/* Brand Core Identity with Scaled Logo Asset */}
        <Link href="/" className="flex items-center gap-3 text-heading no-underline font-semibold text-lg tracking-tight group">
          {/* Increased dimensional footprint bounds from w-6 h-6 to w-9 h-9 for prominence */}
          <div className="relative w-9 h-9 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image 
              src="/logo.png"
              alt="Chronic Pain Free Platform Logo" 
              fill
              priority
              className="object-contain light:invert light:hue-rotate-180 light:mix-blend-multiply"
            />
          </div>
          <span className="capitalize tracking-tight font-bold">
            {CONFIG_LINKS.siteName} <span className="hidden sm:inline display text-xl text-[var(--color-lime)] normal-case font-normal">// lifestyle medicine</span>
          </span>
        </Link>
        
        {/* Persistent Pathing Controller */}
        <nav className="hidden md:flex items-center gap-4 xl:gap-6 mono text-[11px] text-[var(--color-text-2)] uppercase tracking-wider">
          {isHome ? (
            <>
              <a href="#approach" className="no-underline hover:text-heading transition-colors">[ Approach ]</a>
              <a href="#programs" className="no-underline hover:text-heading transition-colors">[ Programs ]</a>
              <a href="#contact" className="no-underline hover:text-heading transition-colors">[ Consult ]</a>
              <Link href="/about" className="no-underline hover:text-heading transition-colors">[ About Me ]</Link>
            </>
          ) : (
            <>
              <Link href="/#approach" className="no-underline hover:text-heading transition-colors">[ Approach ]</Link>
              <Link href="/#programs" className="no-underline hover:text-heading transition-colors">[ Programs ]</Link>
              <Link href="/#contact" className="no-underline hover:text-heading transition-colors">[ Consult ]</Link>
              <Link href="/about" className={`no-underline hover:text-heading transition-colors ${pathname === '/about' ? 'text-[var(--color-lime)] font-bold' : ''}`}>[ About Me ]</Link>
            </>
          )}
        </nav>

        {/* Global Primary Consultation Routing */}
        <div className="flex items-center gap-3">
        <ThemeToggle />
        <a 
          href={CONFIG_LINKS.bookingUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-lime text-xs font-semibold py-2 px-5"
        >
          Book Free Call →
        </a>
        </div>
      </div>
    </header>
  );
}