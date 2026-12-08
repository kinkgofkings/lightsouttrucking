export interface DriverAppShortcut {
  id: string;
  number: string;
  name: string;
  provider: string;
  purpose: string;
  androidUrl: string;
  iosUrl: string;
  webUrl: string;
  customUrl?: string;
  isUserAdded?: boolean;
}

export type LaunchMode = 'auto' | 'android' | 'ios' | 'web';

export const DEFAULT_DRIVER_APPS: DriverAppShortcut[] = [
  {
    id: 'lp-pro',
    number: '01',
    name: 'LP Pro',
    provider: 'Western Express · Lease & Owner-Op',
    purpose: 'Track settlements, truck metrics, statements, and lease-purchase business details.',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.lppro.mobile',
    iosUrl: 'https://apps.apple.com/us/app/lp-pro/id6450485299',
    webUrl: 'https://play.google.com/store/apps/details?id=com.lppro.mobile',
  },
  {
    id: 'we-loaded',
    number: '02',
    name: 'WE Loaded',
    provider: 'Western Express · Freight & Loads',
    purpose: 'View live load assignments, brokerage freight options, trailer tracking, and pay details.',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.loadedbrokerage.mobile',
    iosUrl: 'https://apps.apple.com/us/app/we-loaded/id6758526545',
    webUrl: 'https://play.google.com/store/apps/details?id=com.loadedbrokerage.mobile',
  },
  {
    id: 'workday',
    number: '03',
    name: 'Workday',
    provider: 'HR, Payroll & Benefits',
    purpose: 'Access pay stubs, tax forms, and company HR records. Save your Western Express SSO URL below.',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.workday.workdroidapp',
    iosUrl: 'https://apps.apple.com/us/app/workday/id316800034',
    webUrl: 'https://wd5.myworkday.com/westernexp',
  },
  {
    id: 'transflo',
    number: '04',
    name: 'Transflo Mobile+',
    provider: 'BOL Scanning & Trip Docs',
    purpose: 'Scan and submit bills of lading, proof of delivery, trip paperwork, and weigh-scale tickets.',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.pegasustranstech.transflonowplus',
    iosUrl: 'https://apps.apple.com/us/app/transflo-mobile/id888852656',
    webUrl: 'https://play.google.com/store/apps/details?id=com.pegasustranstech.transflonowplus',
  },
];

export function detectDevicePlatform(): 'android' | 'ios' | 'desktop' {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/.test(ua)) return 'ios';
  return 'desktop';
}

export function resolveShortcutUrl(app: DriverAppShortcut, mode: LaunchMode): string {
  if (app.customUrl && app.customUrl.trim().length > 0) {
    return app.customUrl.trim();
  }

  const effectiveMode =
    mode === 'auto'
      ? (() => {
          const detected = detectDevicePlatform();
          if (detected === 'android') return 'android';
          if (detected === 'ios') return 'ios';
          return 'web';
        })()
      : mode;

  if (effectiveMode === 'android') return app.androidUrl;
  if (effectiveMode === 'ios') return app.iosUrl;
  return app.webUrl;
}
