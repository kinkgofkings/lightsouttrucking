import { COMPANY_INFO } from '../data/freightData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="standalone-safe-bottom border-t border-white/10 bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div>
          <a
            href="#top"
            className="font-display text-base font-bold uppercase tracking-wide text-[#F4F1EA]"
          >
            {COMPANY_INFO.name}
          </a>
          <p className="mt-1 text-xs text-[#9D978B]">
            Owner-Operated Freight &amp; Direct Dispatch · &copy; {currentYear} {COMPANY_INFO.name}.
            All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B8B2A6]">
          <a
            href={COMPANY_INFO.phoneHref}
            className="font-mono tabular-nums transition-colors hover:text-[#F4F1EA]"
          >
            {COMPANY_INFO.phoneDisplay}
          </a>
          <a
            href={`mailto:${COMPANY_INFO.ownerEmail}`}
            className="transition-colors hover:text-[#F4F1EA]"
          >
            {COMPANY_INFO.ownerEmail}
          </a>
          <a
            href={`mailto:${COMPANY_INFO.infoEmail}`}
            className="transition-colors hover:text-[#F4F1EA]"
          >
            {COMPANY_INFO.infoEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
