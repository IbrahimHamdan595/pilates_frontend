import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award, Users, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Pelates, our mission, our expert team, and our approach to Pilates and rehabilitation in Lebanon.',
};

const values = [
  { icon: Heart, title: 'Client-First', desc: 'Every decision starts with what\'s best for the client — not trends or shortcuts.' },
  { icon: Award, title: 'Clinical Excellence', desc: 'Our trainers hold internationally recognized certifications in Pilates and rehabilitation.' },
  { icon: Users, title: 'Community', desc: 'We believe wellness is better together. Pelates is a community, not just a clinic.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-5xl font-bold text-sage-900">
            We&apos;re Redefining Wellness in Lebanon
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Pelates was founded in 2018 with one belief: that everyone deserves access to world-class
            Pilates and rehabilitation care. We combine clinical expertise with a warm, welcoming
            environment to help you move, heal, and thrive.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-sage-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Pelates was born from a simple observation: Lebanon deserved a Pilates studio that
                  took both fitness and rehabilitation seriously. Our founder, a certified STOTT Pilates
                  instructor and physiotherapist, opened our first studio in Achrafieh, Beirut.
                </p>
                <p>
                  What started as a small reformer studio grew into a full-service clinic offering
                  reformer Pilates, private sessions, post-natal programs, sports recovery, and
                  specialist rehabilitation. Today, we have helped over 500 clients transform their
                  bodies and reclaim their health.
                </p>
                <p>
                  Through Lebanon&apos;s many challenges, Pelates remained a place of healing, movement,
                  and community. We&apos;re proud to be part of Beirut&apos;s resilience story.
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-sage-100 aspect-[4/3] flex items-center justify-center">
              <p className="text-sage-400 text-sm">Studio Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-sage-50">
        <div className="container">
          <h2 className="font-heading text-3xl font-bold text-sage-900 text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-8 border border-sage-100 shadow-sm">
                <div className="rounded-xl bg-sage-600 p-3 text-white w-fit mb-5">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-sage-900 mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="container max-w-xl">
          <h2 className="font-heading text-3xl font-bold text-sage-900">Come Visit Us</h2>
          <p className="mt-3 text-muted-foreground">Achrafieh, Beirut, Lebanon. Open 7 days a week.</p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/booking" className="flex items-center gap-2 rounded-full bg-sage-600 px-7 py-3 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
              Book a Session <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="rounded-full border px-7 py-3 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
