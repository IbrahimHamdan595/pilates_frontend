import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, DollarSign, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description: 'Explore Pelates\' range of Pilates and rehabilitation services, including reformer, private, rehab, and group sessions.',
};

const services = [
  {
    category: 'Reformer',
    name: 'Reformer Pilates',
    description: 'Our signature reformer sessions use the state-of-the-art Balanced Body reformer to build full-body strength, flexibility, and body awareness. Suitable for all levels.',
    price: 75,
    duration: 55,
    benefits: ['Improves posture', 'Builds core strength', 'Enhances flexibility', 'Suitable for all levels'],
  },
  {
    category: 'Private',
    name: 'Private Session',
    description: 'One-on-one sessions with a dedicated trainer who designs every class specifically for your body, goals, injuries, and fitness level. Maximum personalisation.',
    price: 120,
    duration: 60,
    benefits: ['Fully personalised', 'Faster results', 'Injury-safe programming', 'Flexible scheduling'],
  },
  {
    category: 'Rehab',
    name: 'Rehabilitation Program',
    description: 'Designed in collaboration with physiotherapy principles, our rehabilitation sessions help you recover from surgery, chronic pain, sports injuries, and more.',
    price: 95,
    duration: 60,
    benefits: ['Post-surgery recovery', 'Pain management', 'Injury prevention', 'Physiotherapy-informed'],
  },
  {
    category: 'Group',
    name: 'Mat Pilates',
    description: 'Classical Pilates on the mat focusing on the core, breath, and fundamental movement patterns. A great entry point and complement to reformer work.',
    price: 45,
    duration: 45,
    benefits: ['Core conditioning', 'Breathing techniques', 'Postural awareness', 'No equipment needed'],
  },
  {
    category: 'Specialised',
    name: 'Post-Natal Pilates',
    description: 'A gentle, expertly designed program for mothers in the post-natal phase. Safely restore core function, address diastasis recti, and regain energy.',
    price: 65,
    duration: 50,
    benefits: ['Pelvic floor recovery', 'Core restoration', 'Safe for new mothers', 'Energy and mood boost'],
  },
  {
    category: 'Specialised',
    name: 'Sports Recovery',
    description: 'Targeted sessions combining Pilates and recovery techniques for active athletes and sports enthusiasts. Improve performance and reduce injury risk.',
    price: 90,
    duration: 60,
    benefits: ['Faster recovery', 'Performance improvement', 'Injury prevention', 'Athletic conditioning'],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-14 bg-gradient-to-b from-sage-50 to-white">
        <div className="container max-w-2xl text-center">
          <h1 className="font-heading text-5xl font-bold text-sage-900">Services & Pricing</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Every program is designed by clinical experts and tailored to your unique needs. Transparent pricing. No hidden fees.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((s) => (
              <div key={s.name} className="rounded-2xl border border-sage-100 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-sage-500">{s.category}</span>
                    <h2 className="font-heading text-2xl font-bold text-sage-900 mt-1">{s.name}</h2>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-sage-700">${s.price}</div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1 justify-end">
                      <Clock className="h-3 w-3" /> {s.duration} min
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                <ul className="grid grid-cols-2 gap-2 mb-6">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs text-sage-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/booking"
                  className="flex items-center gap-2 justify-center rounded-full bg-sage-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors"
                >
                  Book This Session <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages note */}
      <section className="py-16 bg-sage-50">
        <div className="container max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-sage-900">Session Packages</h2>
          <p className="mt-4 text-muted-foreground">
            Ask about our discounted session packages (5, 10, or 20 sessions) and monthly memberships.
            Contact us for corporate wellness packages.
          </p>
          <Link href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-sage-400 px-7 py-3 text-sm font-semibold text-sage-700 hover:bg-sage-100 transition-colors">
            Enquire About Packages
          </Link>
        </div>
      </section>
    </>
  );
}
