import React from 'react';
import {
  CONFIG_LINKS,
  PAIN_DECODED_PRICE,
  PAIN_DECODED_INCLUSIONS,
  GUIDED_ROUTE_INCLUSIONS,
  OPTIONAL_EXTRAS,
} from '../data/coachingData';

const BookingLink = ({ variant, className = '', children }) => (
  <a
    href={CONFIG_LINKS.bookingUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn ${variant} font-semibold ${className}`}
  >
    {children}
  </a>
);

const Step = ({ number, title, price, lede, highlighted = false, last = false, children }) => (
  <li className={`relative sm:pl-[72px] ${last ? '' : 'pb-14 sm:pb-[72px]'}`}>
    {!last && (
      <span aria-hidden="true" className="hidden sm:block absolute left-[19px] top-10 bottom-0 w-px bg-line-2" />
    )}
    <span
      aria-hidden="true"
      className={`mono text-sm font-semibold w-10 h-10 rounded-full border grid place-items-center mb-3.5 sm:mb-0 sm:absolute sm:left-0 sm:top-0 ${
        highlighted ? 'bg-lime-fill border-lime-fill text-[#0a0a0a]' : 'bg-bg-2 border-line-2 text-heading'
      }`}
    >
      {number}
    </span>
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
      <h3 className="text-[28px] leading-snug font-semibold tracking-tight text-heading">{title}</h3>
      {price && <span className="mono text-[28px] font-semibold text-heading">{price}</span>}
    </div>
    <p className="mt-1.5 max-w-[62ch] leading-relaxed text-text-2">{lede}</p>
    {children}
  </li>
);

const PlanCard = ({ highlighted = false, inclusions, children }) => (
  <div
    className={`mt-7 bg-surface border grid grid-cols-1 lg:grid-cols-[5fr_7fr] ${
      highlighted ? 'border-lime' : 'border-line-2'
    }`}
  >
    <div className="flex flex-col p-6 py-7 sm:p-11 border-b lg:border-b-0 lg:border-r border-line">{children}</div>
    <ul className="px-6 py-2 sm:px-11 sm:py-5">
      {inclusions.map(([title, desc]) => (
        <li key={title} className="py-4 border-b border-line last:border-b-0">
          <strong className="block font-semibold text-heading">{title}</strong>
          <span className="text-[15px] leading-relaxed text-text-2">{desc}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default function ProgramsSection() {
  return (
    <section id="programs" className="scroll-mt-20 md:scroll-mt-10 bg-bg-2 border-b border-line py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-[820px] mb-12 md:mb-[72px]">
          <h2 className="text-4xl md:text-[56px] md:leading-[1.06] font-medium tracking-tighter text-heading text-balance">
            Your recovery doesn’t run on a calendar. <span className="display">Neither do our plans.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-2 max-w-[60ch]">
            Start with a free call. Get a clear picture of your pain. Then continue only for as long as you need.
          </p>
        </div>

        <ol>
          <Step
            number="1"
            title="Pre-assessment call"
            price="Free"
            lede="Tell Dr. Ahmed what you are living with and what you have already tried. You will both find out whether this approach suits you, with no obligation to continue."
          >
            <BookingLink variant="btn-ghost" className="mt-6 w-full sm:w-auto">Book the free call</BookingLink>
          </Step>

          <Step
            number="2"
            title="Pain Decoded Session"
            highlighted
            lede="A deep assessment that explains your pain in plain language. Everything is yours to keep, whether or not you continue with coaching."
          >
            <PlanCard highlighted inclusions={PAIN_DECODED_INCLUSIONS}>
              <div className="mono text-7xl leading-none font-semibold tracking-tighter text-lime">{PAIN_DECODED_PRICE}</div>
              <p className="mt-2.5 text-[15px] text-text-2">One fixed fee, paid once</p>
              <p className="mt-7 mb-8 text-[17px] leading-normal text-heading">
                Two hours with a doctor who has lived it.
              </p>
              <BookingLink variant="btn-lime" className="mt-auto">Book your Pain Decoded Session</BookingLink>
              <p className="mt-3 text-sm text-center text-text-2">Booking starts with your free pre-assessment call.</p>
            </PlanCard>
          </Step>

          <Step
            number="3"
            title="Guided Coaching Route"
            last
            lede="One-to-one coaching with Dr. Ahmed, shaped around you and continued only for as long as you need it."
          >
            <PlanCard inclusions={GUIDED_ROUTE_INCLUSIONS}>
              <p className="text-[34px] leading-tight font-semibold tracking-tight text-heading">Priced around you</p>
              <p className="mt-7 text-[17px] leading-normal text-heading">
                No two people need the same support, so you get a personal quote after your Pain Decoded Session.
              </p>
              <p className="mt-3.5 mb-8 text-[15px] leading-relaxed text-text-2">
                You will know the full cost before you decide.
              </p>
              <BookingLink variant="btn-ghost" className="mt-auto">Start with the free call</BookingLink>
            </PlanCard>
          </Step>
        </ol>

        <div className="mt-16 md:mt-[88px] pt-14 border-t border-line-2 grid grid-cols-1 lg:grid-cols-[4fr_8fr] gap-10 lg:gap-12">
          <div>
            <h3 className="text-[28px] leading-tight font-semibold tracking-tight text-heading">Extra help when you need it</h3>
            <p className="mt-2.5 leading-relaxed text-text-2">
              Add these to your Guided Coaching Route, or ask about them on your free call.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {OPTIONAL_EXTRAS.map(([title, desc]) => (
              <li key={title}>
                <strong className="block text-[17px] font-semibold text-heading">{title}</strong>
                <p className="mt-1 text-[15px] leading-relaxed text-text-2">{desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 md:mt-[88px] p-6 py-7 sm:p-12 bg-surface border border-line flex flex-wrap items-center justify-between gap-7">
          <p className="max-w-[24ch] text-[28px] leading-tight font-medium tracking-tight text-heading">
            Not sure where you fit? That is what the free call is for.
          </p>
          <BookingLink variant="btn-lime" className="w-full sm:w-auto">Book the free call</BookingLink>
        </div>
        <p className="mt-6 max-w-[80ch] text-sm leading-relaxed text-text-2">
          Coaching supports your medical care and does not replace it. Results differ from person to person, and no
          specific outcome is guaranteed.
        </p>
      </div>
    </section>
  );
}
