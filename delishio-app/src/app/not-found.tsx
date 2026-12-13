import Link from 'next/link';
import { DelishioWordmark } from '@/components/DelishioWordmark';

export default function NotFoundPage() {
  return (
    <main className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-full max-w-sm rounded-[26px] bg-[#2F1342] border border-white/10 p-7 space-y-5 shadow-2xl">
        <div className="flex justify-center">
          <DelishioWordmark variant="light" className="h-6 w-auto" />
        </div>
        <div className="font-mono text-4xl font-black text-[#FF4D3D]">404</div>
        <div className="space-y-1.5">
          <h1 className="text-xl font-extrabold tracking-tight">Kitchen Not Found</h1>
          <p className="text-xs text-white/65 leading-relaxed">
            That menu or page moved — still zero markups and zero platform fees across our open Delhi kitchens.
          </p>
        </div>
        <Link
          href="/marketplace"
          className="inline-flex w-full items-center justify-center py-3.5 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-sm shadow-coral-glow transition-colors"
        >
          Back to Kitchens
        </Link>
      </div>
    </main>
  );
}
