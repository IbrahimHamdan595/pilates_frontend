import Link from 'next/link';
import { Leaf, Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-sage-900 text-sage-100">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-heading text-xl font-semibold text-white mb-4">
              <Leaf className="h-5 w-5 text-sage-400" />
              Pelates
            </Link>
            <p className="text-sm text-sage-300 leading-relaxed">
              Lebanon&apos;s premier Pilates and rehabilitation clinic. Transforming bodies, restoring health.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-sage-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-sage-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-sage-300">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'Services' },
                { href: '/booking', label: 'Book a Session' },
                { href: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-sage-300">
              {[
                'Reformer Pilates',
                'Private Sessions',
                'Rehabilitation',
                'Mat Pilates',
                'Post-Natal Pilates',
                'Sports Recovery',
              ].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-sage-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-sage-400" />
                Achrafieh, Beirut, Lebanon
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sage-400" />
                +961 1 000 000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-sage-400" />
                hello@pelates.com
              </li>
            </ul>
            <div className="mt-6 text-xs text-sage-400">
              <p>Mon – Fri: 7 AM – 9 PM</p>
              <p>Sat – Sun: 8 AM – 6 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-sage-800">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sage-500">
          <p>© {new Date().getFullYear()} Pelates. All rights reserved.</p>
          <p>Premium Pilates & Rehabilitation — Beirut, Lebanon</p>
        </div>
      </div>
    </footer>
  );
}
