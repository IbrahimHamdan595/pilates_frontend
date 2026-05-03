import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-sage-50 px-4 text-center">
      <Leaf className="h-10 w-10 text-sage-400 mb-6" />
      <h1 className="font-heading text-6xl font-bold text-sage-900 mb-2">404</h1>
      <p className="text-lg text-muted-foreground mb-8">
        This page doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <Link href="/"
        className="rounded-full bg-sage-600 px-7 py-3 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
        Back to Home
      </Link>
    </div>
  );
}
