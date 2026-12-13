'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] flex items-center justify-center p-6 font-sans">
        <div className="max-w-sm w-full rounded-[26px] bg-[#2F1342] border border-white/10 p-6 text-center space-y-4">
          <h1 className="text-lg font-extrabold">Something went wrong</h1>
          <p className="text-xs text-white/65">
            Reload Delishio cleanly to restore your session.
          </p>
          <button
            type="button"
            onClick={reset}
            className="w-full py-3 rounded-full bg-[#FF4D3D] text-white font-extrabold text-xs"
          >
            Reload App
          </button>
        </div>
      </body>
    </html>
  );
}
