import Link from 'next/link';
import { ArrowRight, Star, Shield, Heart, Zap } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pelates — Premium Pilates & Rehabilitation in Lebanon',
  description: 'Transform your body with expert-led Pilates and rehabilitation programs at Pelates, Beirut\'s premier clinic.',
};

const services = [
  { title: 'Reformer Pilates', desc: 'Full-body strength and flexibility on the reformer machine.', price: '$75', tag: 'Most Popular' },
  { title: 'Private Sessions', desc: 'One-on-one coaching tailored to your goals and fitness level.', price: '$120', tag: 'Premium' },
  { title: 'Rehabilitation', desc: 'Physiotherapy-based recovery for injuries and post-surgery.', price: '$95', tag: 'Specialist' },
  { title: 'Mat Pilates', desc: 'Classical mat work for core strength, posture, and breathing.', price: '$45', tag: 'Group' },
];

const testimonials = [
  { name: 'Sara M.', text: 'Pelates completely transformed my posture. After 2 months of reformer sessions, my back pain is gone.', rating: 5 },
  { name: 'Nour K.', text: 'After my knee surgery, the rehabilitation program was exactly what I needed. Professional and caring.', rating: 5 },
  { name: 'Lara H.', text: 'The post-natal sessions helped me regain my strength and confidence. Best investment in my health.', rating: 5 },
];

const features = [
  { icon: Shield, title: 'Expert Trainers', desc: 'STOTT-certified instructors with years of clinical experience.' },
  { icon: Heart, title: 'Personalised Care', desc: 'Every program is tailored to your body, goals, and medical history.' },
  { icon: Zap, title: 'Proven Results', desc: 'Science-backed methods that deliver lasting transformation.' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-sage-50 via-white to-gold-50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sage-200/30 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-gold-200/20 blur-2xl" />
        </div>
        <div className="container relative z-10 pt-24 pb-16">
          <div className="max-w-2xl">
            <span className="inline-block mb-4 rounded-full bg-sage-100 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-sage-700">
              Lebanon&apos;s Premier Pilates Clinic
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-sage-900 leading-tight">
              Move Better.
              <br />
              <span className="text-sage-600">Feel Stronger.</span>
              <br />
              Live Fully.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Pelates offers expert-led Pilates and rehabilitation programs in the heart of Beirut.
              Whether you&apos;re recovering from injury or elevating your fitness, we&apos;re here for every step.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/booking"
                className="flex items-center gap-2 rounded-full bg-sage-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors shadow-md"
              >
                Book a Session <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="flex items-center gap-2 rounded-full border border-sage-300 px-7 py-3.5 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-colors"
              >
                Explore Services
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <span>⭐ 5.0 rated</span>
              <span>·</span>
              <span>500+ happy clients</span>
              <span>·</span>
              <span>Est. Beirut 2018</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-start gap-4 p-8 rounded-2xl bg-sage-50 border border-sage-100">
                <div className="rounded-xl bg-sage-600 p-3 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-sage-900">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-gradient-to-b from-white to-sage-50">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="font-heading text-4xl font-bold text-sage-900">Our Services</h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              From beginner reformer sessions to advanced rehabilitation, we offer programs for every body.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {s.tag && (
                  <span className="absolute top-4 right-4 rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-medium text-gold-700">
                    {s.tag}
                  </span>
                )}
                <h3 className="font-heading text-lg font-semibold text-sage-900">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-bold text-sage-700">{s.price}</span>
                  <Link href="/booking" className="text-sm font-medium text-sage-600 hover:text-sage-800">
                    Book →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="text-sm font-medium text-sage-600 hover:text-sage-800 underline underline-offset-4">
              View all services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-sage-900">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="font-heading text-4xl font-bold text-white">What Our Clients Say</h2>
            <p className="mt-3 text-sage-400 max-w-md mx-auto">Real results from real people who transformed their lives at Pelates.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl bg-sage-800 p-8 border border-sage-700">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-sage-200 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold text-white">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-sage-600 to-sage-700">
        <div className="container text-center">
          <h2 className="font-heading text-4xl font-bold text-white">Ready to Start Your Journey?</h2>
          <p className="mt-4 text-sage-200 text-lg max-w-md mx-auto">
            Book your first session today. Your transformation begins with a single step.
          </p>
          <Link
            href="/booking"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-colors shadow-lg"
          >
            Book Your Session <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
