import { useState } from 'react';
import { UserCheck } from 'lucide-react';
import { ACCOUNTABILITY_PILLARS, COMPANY_INFO } from '../data/freightData';

export function LeadershipSection() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="leadership" className="border-b border-white/10 bg-[#09090B] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative h-full min-h-[360px] sm:min-h-[380px] overflow-hidden rounded-xl border border-white/10 bg-[#121317]">
              {!portraitError ? (
                <>
                  <img
                    src={COMPANY_INFO.ownerPortraitSrc}
                    alt="James, founder and owner-operator of Lights Out Trucking LLC, in the dispatch office"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/55 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="font-display text-xl font-bold uppercase tracking-wide text-[#F4F1EA]">
                      James
                    </div>
                    <div className="mt-0.5 text-sm text-[#E5DEC9]">
                      Founder &amp; Owner-Operator · Lights Out Trucking LLC
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <UserCheck className="h-12 w-12 text-[#EA580C]" aria-hidden="true" />
                  <div className="mt-4 font-display text-xl font-bold uppercase text-[#F4F1EA]">
                    James
                  </div>
                  <div className="mt-1 text-sm text-[#B8B2A6]">
                    Founder &amp; Owner-Operator · Lights Out Trucking LLC
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Story & Direct Accountability Commitments */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#F97316]">Leadership &amp; Accountability</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold uppercase tracking-tight text-[#F4F1EA] [text-wrap:balance]">
                You Deal Directly With the Name on the Door
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#B8B2A6]">
                Lights Out Trucking LLC was built on a straightforward promise: answer the phone,
                protect the customer&apos;s freight, and deliver when we say we will. When you book a
                load with us, you are not passed down a chain of uninvested reps—you have direct
                access to leadership from rate confirmation to final paperwork.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
              {ACCOUNTABILITY_PILLARS.map((pillar) => (
                <div key={pillar.number} className="space-y-2">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-[#E5DEC9]">
                    {pillar.number}. {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9D978B]">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
