import React from 'react';
import Link from 'next/link';
import { CONFIG_LINKS } from '../../data/coachingData';

// Kept so old links to the retired 4 and 6-month tracks still lead somewhere useful.
export const metadata = {
  title: 'Our plans have changed',
  alternates: { canonical: '/subscribe' },
  robots: { index: false, follow: true },
};

export default function SubscribePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24">
      <h1 className="text-4xl md:text-5xl font-medium tracking-tighter text-heading">
        Our plans <span className="display">have changed</span>
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-text-2 max-w-[58ch]">
        We no longer offer fixed 4 and 6-month tracks. Everyone now starts with a free pre-assessment call, and
        coaching continues only for as long as you need it.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <a
          href={CONFIG_LINKS.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-lime font-semibold"
        >
          Book the free call
        </a>
        <Link href="/#programs" className="btn btn-ghost font-semibold">
          See the new plans
        </Link>
      </div>
      <p className="mt-8 text-[15px] leading-relaxed text-text-2">
        Already enrolled? Email{' '}
        <a href={`mailto:${CONFIG_LINKS.email}`} className="text-lime underline">{CONFIG_LINKS.email}</a>{' '}
        with any questions about your track.
      </p>
    </div>
  );
}
