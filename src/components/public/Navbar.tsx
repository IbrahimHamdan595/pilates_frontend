'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent',
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-heading text-xl font-semibold text-sage-700">
          <Leaf className="h-6 w-6 text-sage-500" />
          Pelates
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-sage-600',
                pathname === link.href ? 'text-sage-700' : 'text-foreground/70',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              {user.role === 'client' && (
                <Link href="/my-bookings" className="text-sm font-medium text-foreground/70 hover:text-foreground">
                  My Bookings
                </Link>
              )}
              <Link
                href={user.role === 'admin' ? '/admin' : user.role === 'trainer' ? '/trainer' : '/booking'}
                className="text-sm font-medium text-sage-700 hover:text-sage-600"
              >
                {user.role === 'client' ? 'Book Now' : 'Dashboard'}
              </Link>
              <button
                onClick={logout}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-foreground/70 hover:text-foreground">
                Sign in
              </Link>
              <Link
                href="/booking"
                className="rounded-full bg-sage-600 px-5 py-2 text-sm font-medium text-white hover:bg-sage-700 transition-colors"
              >
                Book a Session
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium py-2 text-foreground/80 hover:text-sage-700"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t space-y-2">
            {user ? (
              <>
                <Link href={user.role === 'admin' ? '/admin' : '/trainer'} onClick={() => setOpen(false)}
                  className="block text-sm font-medium py-2 text-sage-700">
                  Dashboard
                </Link>
                <button onClick={() => { logout(); setOpen(false); }}
                  className="block text-sm text-muted-foreground py-2">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)}
                  className="block text-sm py-2 text-foreground/70">Sign in</Link>
                <Link href="/booking" onClick={() => setOpen(false)}
                  className="block rounded-full bg-sage-600 px-5 py-2 text-sm font-medium text-white text-center">
                  Book a Session
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
