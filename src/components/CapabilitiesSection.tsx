import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FREIGHT_SERVICES, SERVICE_TABS, type ServiceCategory } from '../data/freightData';

export function CapabilitiesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? FREIGHT_SERVICES
      : FREIGHT_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="border-b border-white/10 bg-[#0D0E11] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-2xl">
            <p className="text-sm font-medium text-[#F97316]">Freight Capabilities</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold uppercase tracking-tight text-[#F4F1EA] [text-wrap:balance]">
              Built for Shippers Who Need Freight There On Time
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter freight services"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#15171C] p-1 self-start lg:self-auto"
          >
            {SERVICE_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                    isActive
                      ? 'bg-[#EA580C] text-white'
                      : 'text-[#B8B2A6] hover:bg-white/5 hover:text-[#F4F1EA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const spanClass =
              activeCategory === 'all' && service.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={service.id}
                className={`${spanClass} flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#14161B] p-6 sm:p-8 transition-colors duration-150 hover:border-white/20`}
              >
                <div>
                  <div className="text-xs font-medium text-[#9D978B]">
                    {service.categoryLabel}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F1EA]">
                    {service.number}. {service.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#E5DEC9]">
                    {service.specs.map((spec, idx) => (
                      <span key={spec} className="inline-flex items-center gap-3">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                        <span>{spec}</span>
                      </span>
                    ))}
                  </div>

                  <a
                    href={`#dispatch?equipment=${encodeURIComponent(service.title)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const dispatchEl = document.getElementById('dispatch');
                      dispatchEl?.scrollIntoView({ behavior: 'smooth' });
                      window.dispatchEvent(
                        new CustomEvent('select-equipment-preset', {
                          detail: service.categoryLabel.split('·')[0].trim(),
                        })
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] transition-colors hover:text-[#FB923C] whitespace-nowrap shrink-0"
                  >
                    <span>Book this lane</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Coverage Corridor Strip */}
        <div
          id="coverage"
          className="mt-12 grid grid-cols-1 items-center gap-8 rounded-xl border border-white/10 bg-[#121317] p-5 sm:p-8 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-7">
            <p className="text-sm font-medium text-[#E5DEC9]">Highway &amp; Corridor Coverage</p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F1EA]">
              Regional Turnarounds &amp; Cross-Country Corridors
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
              Whether you are moving palletized retail stock across regional interstates or
              coordinating multi-day OTR freight across major US hubs, Lights Out Trucking LLC
              keeps your load under one roof with transparent routing from origin to consignee.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-white/10 pt-5 sm:grid-cols-3">
              <div>
                <div className="font-mono text-xl font-semibold text-[#F4F1EA] tabular-nums">
                  48 States
                </div>
                <div className="mt-1 text-xs text-[#9D978B]">Continental OTR Reach</div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-[#F4F1EA] tabular-nums">
                  24 / 7
                </div>
                <div className="mt-1 text-xs text-[#9D978B]">Direct Dispatch Contact</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-xl font-semibold text-[#F4F1EA] tabular-nums">
                  1-to-1
                </div>
                <div className="mt-1 text-xs text-[#9D978B]">Owner-Operator Accountability</div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-lg border border-white/10 bg-[#09090B] p-4 sm:p-5">
              <svg
                viewBox="0 0 420 210"
                className="h-auto w-full"
                role="img"
                aria-label="Schematic diagram of major interstate freight corridors served across the United States"
              >
                <rect width="420" height="210" fill="#09090B" />
                {/* Subtle Latitude / Longitude Grid */}
                <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                  <line x1="0" y1="42" x2="420" y2="42" />
                  <line x1="0" y1="84" x2="420" y2="84" />
                  <line x1="0" y1="126" x2="420" y2="126" />
                  <line x1="0" y1="168" x2="420" y2="168" />
                  <line x1="84" y1="0" x2="84" y2="210" />
                  <line x1="168" y1="0" x2="168" y2="210" />
                  <line x1="252" y1="0" x2="252" y2="210" />
                  <line x1="336" y1="0" x2="336" y2="210" />
                </g>

                {/* Stylized Continental Outline */}
                <path
                  d="M42,48 L120,36 L220,42 L296,52 L356,38 L382,66 L364,108 L338,144 L344,174 L318,162 L274,158 L234,178 L206,162 L154,156 L104,150 L56,128 L34,88 Z"
                  fill="#12141A"
                  stroke="rgba(229,222,201,0.22)"
                  strokeWidth="1.5"
                />

                {/* Freight Corridor Routes */}
                <g fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round">
                  <path d="M68,118 Q145,98 228,136" />
                  <path d="M228,136 Q282,118 334,102" />
                  <path d="M168,78 Q228,84 282,74" />
                  <path d="M228,136 L248,78" strokeDasharray="4 4" stroke="#E5DEC9" />
                </g>

                {/* Regional Freight Hubs */}
                {[
                  { x: 68, y: 118, label: 'WEST' },
                  { x: 168, y: 78, label: 'MOUNTAIN' },
                  { x: 228, y: 136, label: 'CENTRAL' },
                  { x: 282, y: 74, label: 'MIDWEST' },
                  { x: 334, y: 102, label: 'EAST' },
                ].map((hub) => (
                  <g key={hub.label}>
                    <circle cx={hub.x} cy={hub.y} r="4.5" fill="#EA580C" stroke="#09090B" strokeWidth="1.5" />
                    <text
                      x={hub.x}
                      y={hub.y - 10}
                      textAnchor="middle"
                      fill="#E5DEC9"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                      letterSpacing="0.06em"
                    >
                      {hub.label}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-[#9D978B]">
                <span>Primary Interstate Corridors</span>
                <span className="font-mono text-[#E5DEC9] tabular-nums">I-10 · I-40 · I-70 · I-80 · I-95</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
