'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';
import { bookingSchema, type BookingFormData } from '@/lib/validations';
import { servicesApi, trainersApi, bookingsApi } from '@/lib/api';
import { formatTime } from '@/lib/utils';
import type { Service, Trainer } from '@/types';

type Step = 1 | 2 | 3 | 4;

export default function BookingPage() {
  const [step, setStep] = useState<Step>(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const serviceId = watch('service_id');
  const trainerId = watch('trainer_id');

  const { data: services } = useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: servicesApi.list,
  });

  const { data: trainers } = useQuery<Trainer[]>({
    queryKey: ['trainers'],
    queryFn: trainersApi.list,
  });

  const { data: slots } = useQuery<string[]>({
    queryKey: ['slots', trainerId, selectedDate, serviceId],
    queryFn: () => bookingsApi.slots(trainerId, selectedDate, serviceId),
    enabled: !!trainerId && !!selectedDate && !!serviceId,
  });

  const { mutate: createBooking, isPending } = useMutation({
    mutationFn: bookingsApi.create,
    onSuccess: () => {
      setConfirmed(true);
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Booking failed. Please try again.');
    },
  });

  const onSubmit = (data: BookingFormData) => {
    createBooking({ ...data, date: selectedDate });
  };

  if (confirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sage-50 pt-20">
        <div className="text-center max-w-md px-4">
          <CheckCircle className="h-16 w-16 text-sage-600 mx-auto mb-6" />
          <h1 className="font-heading text-3xl font-bold text-sage-900 mb-3">Booking Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Your session has been booked. You&apos;ll receive a confirmation email shortly.
            We can&apos;t wait to see you!
          </p>
          <a href="/" className="rounded-full bg-sage-600 px-7 py-3 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sage-50 pt-24 pb-16">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-heading text-4xl font-bold text-sage-900">Book a Session</h1>
          <p className="mt-2 text-muted-foreground">Choose your service, trainer, and preferred time.</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors
                ${step >= s ? 'bg-sage-600 text-white' : 'bg-sage-200 text-sage-500'}`}>
                {s}
              </div>
              {s < 4 && <div className={`h-0.5 w-12 ${step > s ? 'bg-sage-600' : 'bg-sage-200'}`} />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-2xl bg-white border border-sage-100 shadow-sm p-8">

            {/* Step 1: Service */}
            {step === 1 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-sage-900 mb-6 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-sage-600" /> Choose a Service
                </h2>
                <div className="grid gap-3">
                  {services?.map((s: Service) => (
                    <label key={s.id} className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors
                      ${watch('service_id') === s.id ? 'border-sage-600 bg-sage-50' : 'border-sage-100 hover:border-sage-300'}`}>
                      <input type="radio" value={s.id} {...register('service_id')} className="sr-only" />
                      <div>
                        <p className="font-medium text-sage-900">{s.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{s.duration} min · {s.category}</p>
                      </div>
                      <span className="font-bold text-sage-700">${s.price}</span>
                    </label>
                  ))}
                </div>
                {errors.service_id && <p className="text-xs text-destructive mt-2">{errors.service_id.message}</p>}
                <button type="button" onClick={() => { if (serviceId) setStep(2); }}
                  className="mt-6 w-full rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
                  Continue
                </button>
              </div>
            )}

            {/* Step 2: Trainer */}
            {step === 2 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-sage-900 mb-6 flex items-center gap-2">
                  <User className="h-5 w-5 text-sage-600" /> Choose a Trainer
                </h2>
                <div className="grid gap-3">
                  {trainers?.map((t: Trainer) => (
                    <label key={t.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors
                      ${watch('trainer_id') === t.id ? 'border-sage-600 bg-sage-50' : 'border-sage-100 hover:border-sage-300'}`}>
                      <input type="radio" value={t.id} {...register('trainer_id')} className="sr-only" />
                      <div className="h-10 w-10 rounded-full bg-sage-200 flex items-center justify-center text-sage-700 font-semibold text-sm">
                        {t.users?.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-sage-900">{t.users?.name}</p>
                        <p className="text-xs text-muted-foreground">{t.specialization}</p>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.trainer_id && <p className="text-xs text-destructive mt-2">{errors.trainer_id.message}</p>}
                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => setStep(1)}
                    className="flex-1 rounded-full border py-3 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-colors">
                    Back
                  </button>
                  <button type="button" onClick={() => { if (trainerId) setStep(3); }}
                    className="flex-1 rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Date & Time */}
            {step === 3 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-sage-900 mb-6 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-sage-600" /> Choose Date & Time
                </h2>
                <div className="mb-5">
                  <label className="text-sm font-medium mb-1.5 block">Date</label>
                  <input type="date" value={selectedDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => { setSelectedDate(e.target.value); setValue('date', e.target.value); }}
                    className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                </div>
                {selectedDate && slots && (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Available Time Slots</label>
                    {slots.length === 0 ? (
                      <p className="text-sm text-muted-foreground py-4 text-center">No available slots on this date.</p>
                    ) : (
                      <div className="grid grid-cols-4 gap-2">
                        {slots.map((slot: string) => (
                          <label key={slot} className={`text-center p-2 rounded-lg border text-sm cursor-pointer transition-colors
                            ${watch('start_time') === slot ? 'border-sage-600 bg-sage-600 text-white' : 'border-sage-200 hover:border-sage-400'}`}>
                            <input type="radio" value={slot} {...register('start_time')} className="sr-only" />
                            {formatTime(slot)}
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div className="mt-5">
                  <label className="text-sm font-medium mb-1.5 block">Notes (optional)</label>
                  <textarea {...register('notes')} rows={3} placeholder="Any injuries, preferences, or questions..."
                    className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 resize-none" />
                </div>
                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => setStep(2)}
                    className="flex-1 rounded-full border py-3 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-colors">
                    Back
                  </button>
                  <button type="button" onClick={() => { if (selectedDate && watch('start_time')) setStep(4); }}
                    className="flex-1 rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
                    Review Booking
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Confirm */}
            {step === 4 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-sage-900 mb-6">Confirm Your Booking</h2>
                <div className="rounded-xl bg-sage-50 p-5 space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service</span>
                    <span className="font-medium">{services?.find((s: Service) => s.id === serviceId)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Trainer</span>
                    <span className="font-medium">{trainers?.find((t: Trainer) => t.id === trainerId)?.users?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium">{watch('start_time') && formatTime(watch('start_time'))}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-sm font-bold">
                    <span>Total</span>
                    <span className="text-sage-700">${services?.find((s: Service) => s.id === serviceId)?.price}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(3)}
                    className="flex-1 rounded-full border py-3 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-colors">
                    Back
                  </button>
                  <button type="submit" disabled={isPending}
                    className="flex-1 rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
                    {isPending ? 'Booking…' : 'Confirm Booking'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
