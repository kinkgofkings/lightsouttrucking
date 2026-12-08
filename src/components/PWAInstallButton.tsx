import { useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'inline' | 'drawer';
  onActionDone?: () => void;
}

export function PWAInstallButton({ variant = 'inline', onActionDone }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isIOSChrome, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState<'ios-chrome' | 'ios-safari' | 'android' | null>(null);

  if (isInstalled) {
    return null;
  }

  // Native Chromium / Android / Desktop prompt
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={async () => {
          await install();
          onActionDone?.();
        }}
        className={
          variant === 'drawer'
            ? 'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-[#14161B] px-4 py-2.5 text-sm font-semibold text-[#E5DEC9] transition-colors hover:border-white/30 hover:text-white'
            : 'inline-flex min-h-12 items-center gap-2 rounded-md border border-white/15 bg-[#121317] px-4 py-2.5 text-xs font-semibold text-[#E5DEC9] transition-colors duration-150 hover:border-white/30 hover:bg-[#191B20] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]'
        }
      >
        <Download className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
        <span>Add to Home Screen</span>
      </button>
    );
  }

  // Guided flow for iPhone (Chrome or Safari) & Android fallback
  if (isIOS || isAndroid) {
    const guideType = isIOS ? (isIOSChrome ? 'ios-chrome' : 'ios-safari') : 'android';

    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(guideType)}
          className={
            variant === 'drawer'
              ? 'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-[#14161B] px-4 py-2.5 text-sm font-semibold text-[#E5DEC9] transition-colors hover:border-white/30 hover:text-white'
              : 'inline-flex min-h-12 items-center gap-2 rounded-md border border-white/15 bg-[#121317] px-4 py-2.5 text-xs font-semibold text-[#E5DEC9] transition-colors duration-150 hover:border-white/30 hover:bg-[#191B20] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]'
          }
        >
          <Smartphone className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
          <span>Add to Home Screen</span>
        </button>

        {showGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 sm:items-center"
          >
            <div className="w-full max-w-sm rounded-xl border border-white/15 bg-[#121317] p-6 text-[#F4F1EA]">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src="./apple-touch-icon.png"
                    alt="Lights Out Trucking app icon"
                    className="h-12 w-12 rounded-xl border border-white/15 bg-black object-cover shrink-0"
                  />
                  <div>
                    <h3
                      id="pwa-install-guide-title"
                      className="font-display text-lg font-bold uppercase tracking-wide text-[#F4F1EA]"
                    >
                      Add Lights Out App
                    </h3>
                    <p className="text-xs text-[#9D978B]">
                      {showGuide === 'ios-chrome'
                        ? 'iPhone (Google Chrome)'
                        : showGuide === 'ios-safari'
                          ? 'iPhone & iPad (Safari)'
                          : 'Android (Chrome)'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGuide(null)}
                  aria-label="Close install instructions"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-[#B8B2A6] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {showGuide === 'ios-chrome' ? (
                <ol className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm text-[#E5DEC9]">
                  <li className="flex items-start gap-3">
                    <Share className="mt-0.5 h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                    <span>
                      Tap the <strong>Share</strong> icon in the top-right corner of Chrome&apos;s
                      address bar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <PlusSquare
                      className="mt-0.5 h-4 w-4 text-[#F97316] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Scroll down in the share sheet and tap <strong>Add to Home Screen</strong>,
                      then tap <strong>Add</strong>.
                    </span>
                  </li>
                </ol>
              ) : showGuide === 'ios-safari' ? (
                <ol className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm text-[#E5DEC9]">
                  <li className="flex items-start gap-3">
                    <Share className="mt-0.5 h-4 w-4 text-[#F97316] shrink-0" aria-hidden="true" />
                    <span>
                      Tap the <strong>Share</strong> button at the bottom of Safari (or top-right on
                      iPad).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <PlusSquare
                      className="mt-0.5 h-4 w-4 text-[#F97316] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Scroll down and tap <strong>Add to Home Screen</strong>, then tap{' '}
                      <strong>Add</strong>.
                    </span>
                  </li>
                </ol>
              ) : (
                <ol className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm text-[#E5DEC9]">
                  <li>1. Tap the browser menu (three dots in the top-right corner).</li>
                  <li>
                    2. Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => {
                  setShowGuide(null);
                  onActionDone?.();
                }}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC4C06]"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
