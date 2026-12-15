import React, { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#059669] bg-[#059669] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#047857] dark:border-emerald-400 dark:bg-emerald-400 dark:text-[#0B1120] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        Install App
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A] hover:border-[#2563EB] dark:border-slate-600 dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-cyan-400 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Smartphone className="h-4 w-4 text-[#2563EB] dark:text-cyan-400 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{isIOS ? 'Install iOS' : 'Lite App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] p-5 text-[#0F172A] dark:text-[#F8FAFC]">
            <h3 id="pwa-install-title" className="text-lg font-bold">
              Install VidyaSetu for Offline Study
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Built for 2GB RAM Android phones and 2G/3G networks. Lessons marked{' '}
              <strong className="font-bold text-[#059669] dark:text-emerald-400">Saved Offline</strong>{' '}
              open instantly with zero mobile data.
            </p>
            <div className="mt-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#1E293B] p-4 text-sm leading-relaxed">
              {isIOS ? (
                <p>
                  1. Tap the <strong>Share</strong> icon in Safari.
                  <br />
                  2. Tap <strong>Add to Home Screen</strong>.
                </p>
              ) : (
                <p>
                  1. Open in <strong>Chrome on Android</strong> or tablet.
                  <br />
                  2. Tap menu (<strong>⋮</strong>) → <strong>Install App</strong> /{' '}
                  <strong>Add to Home screen</strong>.
                </p>
              )}
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-h-[48px] rounded-xl border-2 border-[#2563EB] bg-[#2563EB] px-6 py-2 text-sm font-bold text-white hover:bg-[#1D4ED8] dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#0B1120] cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
