'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected runtime errors silently in production
    console.error('Delishio runtime boundary caught:', error);
  }, [error]);

  return (
    <main className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-full max-w-sm rounded-[26px] bg-[#2F1342] border border-white/10 p-7 space-y-5 shadow-2xl">
        <span className="inline-block px-3 py-1 rounded-full bg-[#FF4D3D]/15 text-[#FF4D3D] font-mono text-[10px] font-black uppercase">
          Temporary Glitch
        </span>
        <h1 className="text-xl font-extrabold tracking-tight">
          Kitchen service hit a snag
        </h1>
        <p className="text-xs text-white/65 leading-relaxed">
          Your bag and savings remain safe. Tap retry to reload cleanly.
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="flex-1 py-3 rounded-full bg-[#FF4D3D] text-white font-extrabold text-xs shadow-coral-glow active:scale-95 transition-transform"
          >
            Try Again
          </button>
          <Link
            href="/marketplace"
            className="flex-1 py-3 rounded-full bg-[#230C33] border border-white/15 text-[#FAF8F5] font-extrabold text-xs flex items-center justify-center"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
