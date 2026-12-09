import { useState } from 'react';

const DISMISSED_KEY = 'backend_notice_dismissed';

export default function BackendNotice() {
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem(DISMISSED_KEY) === 'true'
  );

  if (dismissed) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISSED_KEY, 'true');
    setDismissed(true);
  };

  return (
    <div
      role="status"
      className="w-full bg-card border-b border-line transition-theme"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-sans text-text-sub transition-theme">
          19wpm is a student project. I'm a student developer, and my Azure
          Student Developer Pack credits have run out. Backend features —
          accounts, saved results, leaderboards, and multiplayer races — are
          temporarily unavailable. Solo typing practice still works. Thanks
          for your patience while I sort out hosting.
        </p>
        <button
          onClick={dismiss}
          aria-label="Dismiss notice"
          className="flex-shrink-0 p-1.5 rounded-lg text-text-dim hover:text-text-main hover:bg-muted transition-theme hover:cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
