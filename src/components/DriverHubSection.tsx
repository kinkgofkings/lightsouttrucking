import { useEffect, useState, type FormEvent } from 'react';
import {
  ExternalLink,
  Lock,
  Plus,
  RotateCcw,
  Settings2,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import {
  DEFAULT_DRIVER_APPS,
  detectDevicePlatform,
  resolveShortcutUrl,
  type DriverAppShortcut,
  type LaunchMode,
} from '../data/driverAppsData';

const APPS_STORAGE_KEY = 'lights_out_driver_apps_v3';
const LEGACY_APPS_STORAGE_KEYS = ['lights_out_driver_apps_v2', 'lights_out_driver_apps_v1'];
const MODE_STORAGE_KEY = 'lights_out_driver_launch_mode_v1';
const PIN_STORAGE_KEY = 'lights_out_driver_pin_v1';

const MODE_OPTIONS: { id: LaunchMode; label: string }[] = [
  { id: 'auto', label: 'Auto Device' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iPhone / iPad' },
  { id: 'web', label: 'Web Portal' },
];

function loadDriverApps(): DriverAppShortcut[] {
  try {
    const savedCurrent = localStorage.getItem(APPS_STORAGE_KEY);
    if (savedCurrent) {
      return JSON.parse(savedCurrent) as DriverAppShortcut[];
    }

    for (const legacyKey of LEGACY_APPS_STORAGE_KEYS) {
      const savedLegacy = localStorage.getItem(legacyKey);
      if (savedLegacy) {
        const legacy = JSON.parse(savedLegacy) as DriverAppShortcut[];
        const migratedDefaults = DEFAULT_DRIVER_APPS.map((fresh) => {
          const match = legacy.find((old) => old.id === fresh.id);
          return match?.customUrl ? { ...fresh, customUrl: match.customUrl } : fresh;
        });
        const userAdded = legacy.filter((item) => item.isUserAdded);
        LEGACY_APPS_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
        return [...migratedDefaults, ...userAdded];
      }
    }

    return DEFAULT_DRIVER_APPS;
  } catch {
    return DEFAULT_DRIVER_APPS;
  }
}

export function DriverHubSection() {
  const [apps, setApps] = useState<DriverAppShortcut[]>(loadDriverApps);

  const [launchMode, setLaunchMode] = useState<LaunchMode>(() => {
    try {
      const saved = localStorage.getItem(MODE_STORAGE_KEY) as LaunchMode | null;
      return saved && ['auto', 'android', 'ios', 'web'].includes(saved) ? saved : 'auto';
    } catch {
      return 'auto';
    }
  });

  const [savedPin, setSavedPin] = useState<string>(() => {
    try {
      return localStorage.getItem(PIN_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(PIN_STORAGE_KEY);
    } catch {
      return true;
    }
  });

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [newPinDraft, setNewPinDraft] = useState('');

  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [customUrlDraft, setCustomUrlDraft] = useState('');
  const [urlError, setUrlError] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);
  const [newShortcutName, setNewShortcutName] = useState('');
  const [newShortcutProvider, setNewShortcutProvider] = useState('');
  const [newShortcutUrl, setNewShortcutUrl] = useState('');
  const [addError, setAddError] = useState('');

  const [detectedPlatform] = useState<'android' | 'ios' | 'desktop'>(() => detectDevicePlatform());

  useEffect(() => {
    try {
      localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(apps));
    } catch {
      // Ignore storage failures
    }
  }, [apps]);

  useEffect(() => {
    try {
      localStorage.setItem(MODE_STORAGE_KEY, launchMode);
    } catch {
      // Ignore storage failures
    }
  }, [launchMode]);

  const handleUnlockSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pinInput.trim() === savedPin) {
      setIsUnlocked(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Try again.');
    }
  };

  const handleSavePin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = newPinDraft.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length < 4) {
      setPinError('Enter a 4 to 6 digit numeric PIN.');
      return;
    }
    try {
      localStorage.setItem(PIN_STORAGE_KEY, cleaned);
    } catch {
      // Ignore storage failures
    }
    setSavedPin(cleaned);
    setNewPinDraft('');
    setPinError('');
    setShowPinSetup(false);
  };

  const handleRemovePin = () => {
    try {
      localStorage.removeItem(PIN_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
    setSavedPin('');
    setIsUnlocked(true);
    setShowPinSetup(false);
    setPinError('');
  };

  const startEditingUrl = (app: DriverAppShortcut) => {
    setEditingAppId(app.id);
    setCustomUrlDraft(app.customUrl ?? resolveShortcutUrl(app, launchMode));
    setUrlError('');
  };

  const saveCustomUrl = (e: FormEvent<HTMLFormElement>, appId: string) => {
    e.preventDefault();
    const trimmed = customUrlDraft.trim();
    if (!trimmed) {
      setApps((prev) =>
        prev.map((item) => (item.id === appId ? { ...item, customUrl: undefined } : item))
      );
      setEditingAppId(null);
      return;
    }

    if (!/^(https?:\/\/|[a-zA-Z][a-zA-Z0-9+.-]*:\/\/)/.test(trimmed)) {
      setUrlError('Enter a full URL starting with https:// or an app scheme.');
      return;
    }

    setApps((prev) =>
      prev.map((item) => (item.id === appId ? { ...item, customUrl: trimmed } : item))
    );
    setEditingAppId(null);
    setUrlError('');
  };

  const handleAddShortcut = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = newShortcutName.trim();
    const provider = newShortcutProvider.trim() || 'Custom Cab Tool';
    const url = newShortcutUrl.trim();

    if (!name) {
      setAddError('Enter an app or portal name.');
      return;
    }
    if (!/^(https?:\/\/|[a-zA-Z][a-zA-Z0-9+.-]*:\/\/)/.test(url)) {
      setAddError('Enter a full link starting with https://');
      return;
    }

    const nextNumber = String(apps.length + 1).padStart(2, '0');
    const created: DriverAppShortcut = {
      id: `custom-${Date.now()}`,
      number: nextNumber,
      name,
      provider,
      purpose: 'Custom saved cab shortcut.',
      androidUrl: url,
      iosUrl: url,
      webUrl: url,
      customUrl: url,
      isUserAdded: true,
    };

    setApps((prev) => [...prev, created]);
    setNewShortcutName('');
    setNewShortcutProvider('');
    setNewShortcutUrl('');
    setAddError('');
    setShowAddForm(false);
  };

  const handleDeleteShortcut = (id: string) => {
    setApps((prev) =>
      prev
        .filter((item) => item.id !== id)
        .map((item, idx) => ({ ...item, number: String(idx + 1).padStart(2, '0') }))
    );
  };

  const handleResetAllDefaults = () => {
    setApps(DEFAULT_DRIVER_APPS);
    setEditingAppId(null);
  };

  return (
    <section id="driver-hub" className="border-b border-white/10 bg-[#09090B] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-2xl">
            <p className="text-sm font-medium text-[#F97316]">Driver Cab Launcher</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold uppercase tracking-tight text-[#F4F1EA] [text-wrap:balance]">
              Quick Launch for Daily Operations Apps
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
              One-tap shortcuts for LP Pro, WE Loaded, Workday, and Transflo. Because third-party
              driver apps block browser framing for login security, each shortcut launches directly in
              your installed mobile app or a dedicated browser tab.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {isUnlocked && (
              <div
                role="tablist"
                aria-label="Target device platform"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#14161B] p-1"
              >
                {MODE_OPTIONS.map((option) => {
                  const active = launchMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLaunchMode(option.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                        active
                          ? 'bg-[#EA580C] text-white'
                          : 'text-[#B8B2A6] hover:bg-white/5 hover:text-[#F4F1EA]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}

            {savedPin ? (
              isUnlocked ? (
                <button
                  type="button"
                  onClick={() => setIsUnlocked(false)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/15 bg-[#14161B] px-3.5 py-2 text-xs font-medium text-[#E5DEC9] transition-colors hover:border-white/30 whitespace-nowrap shrink-0"
                >
                  <Lock className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>Lock Cab Hub</span>
                </button>
              ) : null
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowPinSetup((prev) => !prev);
                  setPinError('');
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/15 bg-[#14161B] px-3.5 py-2 text-xs font-medium text-[#E5DEC9] transition-colors hover:border-white/30 whitespace-nowrap shrink-0"
              >
                <Lock className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>Set Cab PIN</span>
              </button>
            )}
          </div>
        </div>

        {/* Optional PIN Setup Bar */}
        {showPinSetup && isUnlocked && (
          <form
            onSubmit={handleSavePin}
            className="mt-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#121317] p-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-md flex-1">
              <label htmlFor="cab-pin-setup" className="block text-xs font-medium text-[#E5DEC9]">
                Set 4–6 Digit Cab Lock PIN (Saved on this device)
              </label>
              <input
                id="cab-pin-setup"
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={newPinDraft}
                onChange={(e) => {
                  setNewPinDraft(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder="Enter 4–6 digits"
                className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 font-mono text-sm text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
              />
              {pinError && (
                <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                  {pinError}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center rounded-md bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC4C06]"
              >
                Save PIN
              </button>
              {savedPin && (
                <button
                  type="button"
                  onClick={handleRemovePin}
                  className="inline-flex min-h-11 items-center rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-[#B8B2A6] hover:text-white"
                >
                  Remove PIN
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowPinSetup(false)}
                className="inline-flex min-h-11 items-center rounded-md px-3 py-2 text-xs text-[#9D978B] hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Locked View vs Unlocked App Grid */}
        {!isUnlocked ? (
          <div className="mt-10 mx-auto max-w-md rounded-xl border border-white/10 bg-[#14161B] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold uppercase text-[#F4F1EA]">
                Cab Hub Locked
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#B8B2A6]">
              Enter your device PIN to access driver app shortcuts and saved portal links.
            </p>
            <form onSubmit={handleUnlockSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="unlock-pin" className="block text-xs font-medium text-[#E5DEC9]">
                  PIN
                </label>
                <input
                  id="unlock-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    if (pinError) setPinError('');
                  }}
                  placeholder="••••"
                  className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 font-mono text-base tracking-widest text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                />
                {pinError && (
                  <p role="alert" className="mt-1 text-xs text-[#FB923C]">
                    {pinError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC4C06]"
              >
                <Unlock className="h-4 w-4" aria-hidden="true" />
                <span>Unlock Driver Tools</span>
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {apps.map((app) => {
                const targetUrl = resolveShortcutUrl(app, launchMode);
                const isEditing = editingAppId === app.id;

                return (
                  <article
                    key={app.id}
                    className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#14161B] p-5 sm:p-6 transition-colors duration-150 hover:border-white/20"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[#9D978B]">
                            {app.provider}
                            {app.customUrl ? ' · Custom Link Saved' : ''}
                          </div>
                          <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F1EA]">
                            {app.number}. {app.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              isEditing ? setEditingAppId(null) : startEditingUrl(app)
                            }
                            aria-label={`Configure URL for ${app.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#0D0E11] text-[#B8B2A6] transition-colors hover:border-white/25 hover:text-white"
                          >
                            {isEditing ? (
                              <X className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Settings2 className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>

                          {app.isUserAdded && (
                            <button
                              type="button"
                              onClick={() => handleDeleteShortcut(app.id)}
                              aria-label={`Remove ${app.name}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#0D0E11] text-[#B8B2A6] transition-colors hover:border-white/25 hover:text-[#FB923C]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#B8B2A6]">{app.purpose}</p>

                      {isEditing && (
                        <form
                          onSubmit={(e) => saveCustomUrl(e, app.id)}
                          className="mt-4 space-y-3 border-t border-white/10 pt-4"
                        >
                          <label
                            htmlFor={`url-${app.id}`}
                            className="block text-xs font-medium text-[#E5DEC9]"
                          >
                            Custom Portal or Deep-Link URL (leave blank to restore default)
                          </label>
                          <input
                            id={`url-${app.id}`}
                            type="text"
                            value={customUrlDraft}
                            onChange={(e) => {
                              setCustomUrlDraft(e.target.value);
                              if (urlError) setUrlError('');
                            }}
                            placeholder="https://..."
                            className="min-h-10 w-full rounded-md border border-white/15 bg-[#09090B] px-3 py-2 font-mono text-xs text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                          />
                          {urlError && (
                            <p role="alert" className="text-xs text-[#FB923C]">
                              {urlError}
                            </p>
                          )}
                          <div className="flex items-center gap-2">
                            <button
                              type="submit"
                              className="inline-flex min-h-9 items-center rounded-md bg-[#EA580C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#DC4C06]"
                            >
                              Save Link
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setApps((prev) =>
                                  prev.map((item) =>
                                    item.id === app.id ? { ...item, customUrl: undefined } : item
                                  )
                                );
                                setEditingAppId(null);
                              }}
                              className="inline-flex min-h-9 items-center rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#B8B2A6] hover:text-white"
                            >
                              Restore Default
                            </button>
                          </div>
                        </form>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <span className="min-w-0 flex-1 truncate font-mono text-xs text-[#9D978B]">
                        {targetUrl.replace(/^https?:\/\//, '')}
                      </span>

                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#DC4C06] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <span>Open {app.name}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Utility Strip: Add Custom App & Platform Info */}
            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <div className="text-xs text-[#9D978B]">
                Detected device mode:{' '}
                <span className="font-mono text-[#E5DEC9] uppercase">{detectedPlatform}</span>
                {savedPin ? ' · Cab PIN Active' : ''}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {savedPin && (
                  <button
                    type="button"
                    onClick={() => setShowPinSetup((prev) => !prev)}
                    className="inline-flex min-h-10 items-center rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-[#B8B2A6] hover:border-white/25 hover:text-white"
                  >
                    Change Cab PIN
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleResetAllDefaults}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-[#B8B2A6] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm((prev) => !prev);
                    setAddError('');
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/15 bg-[#14161B] px-3.5 py-1.5 text-xs font-semibold text-[#E5DEC9] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>Add Cab Shortcut</span>
                </button>
              </div>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAddShortcut}
                className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#14161B] p-6 sm:grid-cols-3"
              >
                <div>
                  <label htmlFor="new-app-name" className="block text-xs font-medium text-[#E5DEC9]">
                    Shortcut Name *
                  </label>
                  <input
                    id="new-app-name"
                    type="text"
                    value={newShortcutName}
                    onChange={(e) => {
                      setNewShortcutName(e.target.value);
                      if (addError) setAddError('');
                    }}
                    placeholder="e.g. Fuel Card / ELD Portal"
                    className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-app-provider"
                    className="block text-xs font-medium text-[#E5DEC9]"
                  >
                    Category / Provider
                  </label>
                  <input
                    id="new-app-provider"
                    type="text"
                    value={newShortcutProvider}
                    onChange={(e) => setNewShortcutProvider(e.target.value)}
                    placeholder="e.g. Fleet Fuel & Scale"
                    className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 text-sm text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="new-app-url" className="block text-xs font-medium text-[#E5DEC9]">
                    App or Portal URL *
                  </label>
                  <input
                    id="new-app-url"
                    type="url"
                    value={newShortcutUrl}
                    onChange={(e) => {
                      setNewShortcutUrl(e.target.value);
                      if (addError) setAddError('');
                    }}
                    placeholder="https://..."
                    className="mt-1.5 min-h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 py-2 font-mono text-sm text-[#F4F1EA] focus:border-[#EA580C] focus:outline-none"
                  />
                </div>

                {addError && (
                  <p role="alert" className="text-xs text-[#FB923C] sm:col-span-3">
                    {addError}
                  </p>
                )}

                <div className="flex items-center gap-3 sm:col-span-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center rounded-md bg-[#EA580C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#DC4C06]"
                  >
                    Save Shortcut
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="inline-flex min-h-11 items-center rounded-md px-3 py-2 text-xs text-[#9D978B] hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </section>
  );
}
