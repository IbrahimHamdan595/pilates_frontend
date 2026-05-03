'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contactSchema, type ContactFormData } from '@/lib/validations';

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success('Message sent! We\'ll get back to you within 24 hours.');
        reset();
      }
    } catch {
      toast.error('Failed to send message. Please try again.');
    }
  };

  return (
    <>
      <section className="pt-28 pb-14 bg-gradient-to-b from-sage-50 to-white">
        <div className="container max-w-2xl text-center">
          <h1 className="font-heading text-5xl font-bold text-sage-900">Get in Touch</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a question or want to book a consultation? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Name *</label>
                  <input {...register('name')}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
                    placeholder="Your full name" />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Phone</label>
                  <input {...register('phone')}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
                    placeholder="+961 70 000 000" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Email *</label>
                <input {...register('email')} type="email"
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
                  placeholder="you@example.com" />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Subject</label>
                <input {...register('subject')}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
                  placeholder="What can we help you with?" />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Message *</label>
                <textarea {...register('message')} rows={5}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 resize-none"
                  placeholder="Tell us more..." />
                {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
              </div>

              <button type="submit" disabled={isSubmitting}
                className="w-full rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-sage-900 mb-6">Contact Information</h2>
                <ul className="space-y-5">
                  {[
                    { icon: MapPin, label: 'Address', value: 'Achrafieh, Beirut, Lebanon' },
                    { icon: Phone, label: 'Phone / WhatsApp', value: '+961 1 000 000' },
                    { icon: Mail, label: 'Email', value: 'hello@pelates.com' },
                  ].map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-start gap-4">
                      <div className="rounded-lg bg-sage-100 p-2.5 text-sage-600 mt-0.5">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
                        <p className="text-sm text-foreground mt-0.5">{value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-sage-50 p-6 border border-sage-100">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4 text-sage-600" />
                  <h3 className="font-semibold text-sage-900">Opening Hours</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex justify-between"><span>Monday – Friday</span><span className="font-medium text-foreground">7:00 AM – 9:00 PM</span></li>
                  <li className="flex justify-between"><span>Saturday</span><span className="font-medium text-foreground">8:00 AM – 7:00 PM</span></li>
                  <li className="flex justify-between"><span>Sunday</span><span className="font-medium text-foreground">9:00 AM – 5:00 PM</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
