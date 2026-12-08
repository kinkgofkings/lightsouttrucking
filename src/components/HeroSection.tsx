import { useState } from 'react';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/freightData';
import { PWAInstallButton } from './PWAInstallButton';

export function HeroSection() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="top" className="border-b border-white/10 bg-[#09090B]">
      <div className="mx-auto max-w-[1200px] px-4 pt-10 pb-10 sm:px-6 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Value Proposition */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#E5DEC9]/80">
                Owner-Operated Freight · Direct Dispatch · Nationwide OTR
              </p>

              <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.6vw,4.15rem)] leading-[1.04] font-bold tracking-tight uppercase text-[#F4F1EA] [text-wrap:balance]">
                Freight Moved Right. Night or Day.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B2A6] sm:text-lg">
                Lights Out Trucking LLC delivers dependable over-the-road hauling with direct
                accountability from pickup to proof of delivery. No broker runaround—just straight
                communication, maintained iron, and schedules kept.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#dispatch"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-md bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DC4C06] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span>Request a Freight Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-md border border-white/15 bg-[#121317] px-5 py-3 font-mono text-sm font-medium text-[#E5DEC9] tabular-nums transition-colors duration-150 hover:border-white/30 hover:bg-[#191B20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                >
                  <Phone className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>

                <PWAInstallButton />
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-sm text-[#9D978B]">
                Direct Dispatch Desk: Speak with James for lane availability, spot rates, and
                dedicated contract freight across the lower 48 states.
              </p>
            </div>
          </div>

          {/* Right Column: Official Emblem Showcase */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative flex h-full min-h-[300px] sm:min-h-[340px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#000000] p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.14)_0%,rgba(0,0,0,0)_68%)]"
              />
              {!logoError ? (
                <img
                  src={COMPANY_INFO.logoSrc}
                  alt="Lights Out Trucking LLC official emblem featuring a dark long-nose semi truck with fiery exhaust stacks"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="relative z-10 max-h-[390px] w-full object-contain lg:h-full"
                />
              ) : (
                <div className="relative z-10 flex flex-col items-center justify-center text-center p-8">
                  <ShieldCheck className="h-14 w-14 text-[#EA580C]" aria-hidden="true" />
                  <span className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-[#E5DEC9]">
                    {COMPANY_INFO.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operations Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#121317] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="min-w-0 p-5">
            <div className="text-xs font-medium text-[#9D978B]">Direct Dispatch Line</div>
            <a
              href={COMPANY_INFO.phoneHref}
              className="mt-1.5 block font-mono text-base font-semibold text-[#F4F1EA] tabular-nums transition-colors hover:text-[#F97316]"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>

          <div className="min-w-0 p-5">
            <div className="text-xs font-medium text-[#9D978B]">Owner &amp; Operations</div>
            <a
              href={`mailto:${COMPANY_INFO.ownerEmail}`}
              className="mt-1.5 block truncate text-sm font-semibold text-[#F4F1EA] transition-colors hover:text-[#F97316]"
            >
              {COMPANY_INFO.ownerEmail}
            </a>
          </div>

          <div className="min-w-0 p-5">
            <div className="text-xs font-medium text-[#9D978B]">General &amp; Load Inquiries</div>
            <a
              href={`mailto:${COMPANY_INFO.infoEmail}`}
              className="mt-1.5 block truncate text-sm font-semibold text-[#F4F1EA] transition-colors hover:text-[#F97316]"
            >
              {COMPANY_INFO.infoEmail}
            </a>
          </div>

          <div className="min-w-0 p-5">
            <div className="text-xs font-medium text-[#9D978B]">Operating Scope</div>
            <div className="mt-1.5 text-sm font-semibold text-[#E5DEC9] tabular-nums">
              48-State OTR · Day &amp; Night
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
