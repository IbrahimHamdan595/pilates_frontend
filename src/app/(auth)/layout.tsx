import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col bg-sage-900 p-10 text-white">
        <Link href="/" className="flex items-center gap-2 font-heading text-xl font-semibold">
          <Leaf className="h-6 w-6 text-sage-400" />
          Pelates
        </Link>
        <div className="flex-1 flex flex-col justify-center max-w-sm">
          <blockquote className="font-heading text-3xl font-light leading-snug text-sage-100">
            &ldquo;Every body has the capacity to move beautifully.
            We&apos;re here to help you find yours.&rdquo;
          </blockquote>
          <p className="mt-6 text-sage-400 text-sm">— The Pelates Team</p>
        </div>
        <p className="text-sage-500 text-xs">© {new Date().getFullYear()} Pelates, Beirut, Lebanon</p>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-8 bg-sage-50">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2 font-heading text-xl font-semibold text-sage-700">
              <Leaf className="h-5 w-5 text-sage-500" />
              Pelates
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
