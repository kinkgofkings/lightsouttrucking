export const COMPANY_INFO = {
  name: 'Lights Out Trucking LLC',
  owner: 'James',
  phoneDisplay: '(826) 255-0831',
  phoneHref: 'tel:+18262550831',
  rawPhone: '8262550831',
  ownerEmail: 'james@lightsouttrucking.com',
  infoEmail: 'info@lightsouttrucking.com',
  logoSrc: './assets/aistudio/lights-out-logo_138726b4.jpg',
  ownerPortraitSrc: './assets/aistudio/sce_2030aa2e.jpg',
} as const;

export type ServiceCategory = 'all' | 'dry-van' | 'flatbed' | 'expedited';

export interface FreightService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  specs: string[];
  featured?: boolean;
}

export const SERVICE_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'dry-van', label: 'Dry Van' },
  { id: 'flatbed', label: 'Flatbed & Heavy' },
  { id: 'expedited', label: 'Expedited & Night' },
];

export const FREIGHT_SERVICES: FreightService[] = [
  {
    id: 'otr-long-haul',
    number: '01',
    title: 'Over-the-Road Long Haul',
    category: 'dry-van',
    categoryLabel: 'Dry Van · 48-State OTR',
    summary:
      'Consistent coast-to-coast general freight movement with single-driver accountability from pickup dock to final receiver sign-off.',
    specs: ['53ft Dry Van & Enclosed Freight', 'Direct Dispatch Check-Ins', 'Clean POD Turnaround'],
    featured: true,
  },
  {
    id: 'night-expedited',
    number: '02',
    title: 'After-Hours & Expedited Runs',
    category: 'expedited',
    categoryLabel: 'Expedited · Time-Critical',
    summary:
      'When production lines or distribution schedules cannot wait for morning windows, our equipment rolls through the night to meet tight appointments.',
    specs: ['Overnight & Early AM Windows', 'Direct Owner Communication', 'Priority Route Planning'],
  },
  {
    id: 'flatbed-industrial',
    number: '03',
    title: 'Flatbed & Industrial Equipment',
    category: 'flatbed',
    categoryLabel: 'Flatbed · Secured Cargo',
    summary:
      'Careful load securement, tarping, and routing for building materials, machinery, palletized steel, and jobsite freight.',
    specs: ['Chains, Straps & Full Tarping', 'Jobsite & Yard Deliveries', 'Strict Securement Inspection'],
  },
  {
    id: 'dedicated-lanes',
    number: '04',
    title: 'Dedicated Contract Lanes',
    category: 'dry-van',
    categoryLabel: 'Contract · Scheduled Lanes',
    summary:
      'Repeatable weekly or monthly freight lanes for shippers who want predictable capacity, locked-in communication, and zero broker guesswork.',
    specs: ['Consistent Weekly Capacity', 'Single Point of Contact', 'Transparent Rate Agreements'],
    featured: true,
  },
];

export const ACCOUNTABILITY_PILLARS = [
  {
    number: '01',
    title: 'Direct Owner Access',
    detail: 'Speak directly with James at (826) 255-0831—no call centers, no layered dispatch queues.',
  },
  {
    number: '02',
    title: 'Honest Rate Confirmations',
    detail: 'Clear all-in quotes sent from james@lightsouttrucking.com with zero hidden accessorial surprises.',
  },
  {
    number: '03',
    title: 'Proactive Check-Calls',
    detail: 'Consistent arrival, loaded, and transit updates so your shipping desk always knows where freight stands.',
  },
  {
    number: '04',
    title: 'Equipment Kept Road-Ready',
    detail: 'Preventive maintenance schedules and thorough pre-trip inspections protect your freight from avoidable delays.',
  },
];
