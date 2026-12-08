import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, Send, RotateCcw } from 'lucide-react';
import { COMPANY_INFO } from '../data/freightData';

interface QuoteSubmission {
  id: string;
  contactName: string;
  company: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  equipment: string;
  pickupDate: string;
  notes: string;
  submittedAt: string;
}

type FieldErrors = Partial<Record<keyof QuoteSubmission, string>>;

const EQUIPMENT_OPTIONS = [
  'Dry Van',
  'Flatbed',
  'Expedited / Time-Critical',
  'Dedicated Contract Lane',
];

const INITIAL_FORM = {
  contactName: '',
  company: '',
  email: '',
  phone: '',
  origin: '',
  destination: '',
  equipment: 'Dry Van',
  pickupDate: '',
  notes: '',
};

const STORAGE_KEY = 'lights_out_last_quote_v1';

export function DispatchQuoteSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuoteSubmission | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as QuoteSubmission) : null;
    } catch {
      return null;
    }
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const handlePreset = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const requested = customEvent.detail;
      if (!requested) return;
      const match = EQUIPMENT_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(requested.toLowerCase())
      );
      if (match) {
        setForm((prev) => ({ ...prev, equipment: match }));
      }
      setSubmittedQuote(null);
    };

    window.addEventListener('select-equipment-preset', handlePreset);
    return () => window.removeEventListener('select-equipment-preset', handlePreset);
  }, []);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!form.contactName.trim()) {
      nextErrors.contactName = 'Enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!form.origin.trim()) {
      nextErrors.origin = 'Enter pickup city and state.';
    }
    if (!form.destination.trim()) {
      nextErrors.destination = 'Enter delivery city and state.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const submission: QuoteSubmission = {
      id: `LOT-${Math.floor(100000 + Math.random() * 900000)}`,
      contactName: form.contactName.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      origin: form.origin.trim(),
      destination: form.destination.trim(),
      equipment: form.equipment,
      pickupDate: form.pickupDate.trim(),
      notes: form.notes.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    setErrors({});
    setSubmittedQuote(submission);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleStartNew = () => {
    setSubmittedQuote(null);
    setForm(INITIAL_FORM);
    setErrors({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const buildMailtoHref = (quote: QuoteSubmission) => {
    const subject = `Freight Quote Request (${quote.id}): ${quote.origin} to ${quote.destination}`;
    const bodyLines = [
      `Reference: ${quote.id}`,
      `Contact: ${quote.contactName}${quote.company ? ` (${quote.company})` : ''}`,
      `Email: ${quote.email}`,
      `Phone: ${quote.phone}`,
      `Equipment: ${quote.equipment}`,
      `Origin: ${quote.origin}`,
      `Destination: ${quote.destination}`,
      quote.pickupDate ? `Target Pickup Date: ${quote.pickupDate}` : '',
      quote.notes ? `Load Notes: ${quote.notes}` : '',
    ].filter(Boolean);

    return `mailto:${COMPANY_INFO.ownerEmail}?cc=${encodeURIComponent(
      COMPANY_INFO.infoEmail
    )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  return (
    <section id="dispatch" className="bg-[#0D0E11] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Dispatch Directory */}
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm font-medium text-[#F97316]">Direct Dispatch &amp; Quotes</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold uppercase tracking-tight text-[#F4F1EA] [text-wrap:balance]">
              Put Your Next Load on Our Schedule
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B8B2A6]">
              Send lane details directly to James or call the dispatch desk for immediate rate
              availability. No automated phone trees—real answers when you need capacity.
            </p>

            <div className="mt-8 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#14161B]">
              {/* Direct Phone */}
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#9D978B]">Direct Phone</div>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-base font-semibold text-[#F4F1EA] tabular-nums transition-colors hover:text-[#F97316]"
                  >
                    <Phone className="h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', COMPANY_INFO.rawPhone)}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/10 bg-[#0D0E11] px-3 py-1.5 text-xs font-medium text-[#E5DEC9] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* James Direct Email */}
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#9D978B]">Owner &amp; Dispatch</div>
                  <a
                    href={`mailto:${COMPANY_INFO.ownerEmail}`}
                    className="mt-1 flex items-center gap-2 truncate text-sm font-semibold text-[#F4F1EA] transition-colors hover:text-[#F97316]"
                  >
                    <Mail className="h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                    <span className="truncate">{COMPANY_INFO.ownerEmail}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('ownerEmail', COMPANY_INFO.ownerEmail)}
                  aria-label="Copy James email address"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/10 bg-[#0D0E11] px-3 py-1.5 text-xs font-medium text-[#E5DEC9] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedField === 'ownerEmail' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Info Email */}
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#9D978B]">General Inquiries &amp; Paperwork</div>
                  <a
                    href={`mailto:${COMPANY_INFO.infoEmail}`}
                    className="mt-1 flex items-center gap-2 truncate text-sm font-semibold text-[#F4F1EA] transition-colors hover:text-[#F97316]"
                  >
                    <Mail className="h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                    <span className="truncate">{COMPANY_INFO.infoEmail}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('infoEmail', COMPANY_INFO.infoEmail)}
                  aria-label="Copy general inquiries email address"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/10 bg-[#0D0E11] px-3 py-1.5 text-xs font-medium text-[#E5DEC9] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedField === 'infoEmail' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quote Request Form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#14161B] p-5 sm:p-8">
              {submittedQuote ? (
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-5">
                    <p className="font-mono text-xs font-semibold text-[#F97316] tabular-nums">
                      Quote Reference {submittedQuote.id}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F1EA]">
                      Load Summary Prepared
                    </h3>
                    <p className="mt-2 text-sm text-[#B8B2A6]">
                      Send this formatted request directly through your email client to{' '}
                      <span className="text-[#F4F1EA]">{COMPANY_INFO.ownerEmail}</span> or call{' '}
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="font-mono text-[#E5DEC9] underline underline-offset-4 hover:text-[#F97316]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>{' '}
                      for immediate confirmation.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#9D978B]">Shipper Contact</dt>
                      <dd className="mt-1 font-medium text-[#F4F1EA]">
                        {submittedQuote.contactName}
                        {submittedQuote.company ? ` · ${submittedQuote.company}` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9D978B]">Equipment</dt>
                      <dd className="mt-1 font-medium text-[#F4F1EA]">{submittedQuote.equipment}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9D978B]">Origin</dt>
                      <dd className="mt-1 font-medium text-[#F4F1EA]">{submittedQuote.origin}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9D978B]">Destination</dt>
                      <dd className="mt-1 font-medium text-[#F4F1EA]">
                        {submittedQuote.destination}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9D978B]">Reply Contact</dt>
                      <dd className="mt-1 font-mono text-xs text-[#E5DEC9] tabular-nums">
                        {submittedQuote.email} · {submittedQuote.phone}
                      </dd>
                    </div>
                    {submittedQuote.pickupDate && (
                      <div>
                        <dt className="text-xs text-[#9D978B]">Target Pickup</dt>
                        <dd className="mt-1 font-mono text-xs text-[#E5DEC9] tabular-nums">
                          {submittedQuote.pickupDate}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {submittedQuote.notes && (
                    <div className="border-t border-white/10 pt-4">
                      <div className="text-xs text-[#9D978B]">Commodity &amp; Notes</div>
                      <p className="mt-1 text-sm text-[#E5DEC9]">{submittedQuote.notes}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                    <a
                      href={buildMailtoHref(submittedQuote)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC4C06] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleStartNew}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 bg-[#0D0E11] px-4 py-2.5 text-sm font-medium text-[#E5DEC9] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>New Quote Request</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#F4F1EA]">
                      Request a Load Quote
                    </h3>
                    <p className="mt-1 text-xs text-[#9D978B]">
                      Required fields are validated before preparing your dispatch summary.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="block text-xs font-medium text-[#E5DEC9]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={form.contactName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, contactName: e.target.value }));
                          if (errors.contactName) setErrors((prev) => ({ ...prev, contactName: undefined }));
                        }}
                        placeholder="Alex Miller"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                      />
                      {errors.contactName && (
                        <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                          {errors.contactName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-xs font-medium text-[#E5DEC9]">
                        Company / Brokerage
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Optional"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#E5DEC9]">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="dispatch@company.com"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-[#E5DEC9]">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="(555) 234-5678"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 font-mono text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="origin" className="block text-xs font-medium text-[#E5DEC9]">
                        Origin (City, State) *
                      </label>
                      <input
                        id="origin"
                        type="text"
                        value={form.origin}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, origin: e.target.value }));
                          if (errors.origin) setErrors((prev) => ({ ...prev, origin: undefined }));
                        }}
                        placeholder="Dallas, TX"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                      />
                      {errors.origin && (
                        <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                          {errors.origin}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="destination"
                        className="block text-xs font-medium text-[#E5DEC9]"
                      >
                        Destination (City, State) *
                      </label>
                      <input
                        id="destination"
                        type="text"
                        value={form.destination}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, destination: e.target.value }));
                          if (errors.destination) {
                            setErrors((prev) => ({ ...prev, destination: undefined }));
                          }
                        }}
                        placeholder="Atlanta, GA"
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                      />
                      {errors.destination && (
                        <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                          {errors.destination}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="equipment"
                        className="block text-xs font-medium text-[#E5DEC9]"
                      >
                        Service / Equipment
                      </label>
                      <select
                        id="equipment"
                        value={form.equipment}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, equipment: e.target.value }))
                        }
                        className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                      >
                        {EQUIPMENT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="pickupDate"
                        className="block text-xs font-medium text-[#E5DEC9]"
                      >
                        Target Pickup Date
                      </label>
                      <input
                        id="pickupDate"
                        type="date"
                        value={form.pickupDate}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, pickupDate: e.target.value }))
                        }
                        className="mt-1.5 min-h-11 w-full min-w-0 max-w-full appearance-none rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 font-mono text-sm text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-xs font-medium text-[#E5DEC9]">
                      Commodity, Weight &amp; Dock Notes
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                      placeholder="Approx. weight, pallet count, appointment windows, or special handling instructions..."
                      className="mt-1.5 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#6B665D] focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DC4C06] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Quote Request</span>
                    </button>

                    <span className="text-xs text-[#9D978B]">
                      Routes to {COMPANY_INFO.ownerEmail}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
