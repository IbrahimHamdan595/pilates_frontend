'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Clock, X } from 'lucide-react';
import { useMyBookings, useCancelBooking } from '@/hooks/useBookings';
import type { Booking } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { formatDate, formatTime, bookingStatusColor } from '@/lib/utils';
import Link from 'next/link';

export default function MyBookingsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { data: bookings, isLoading } = useMyBookings();
  const { mutate: cancel } = useCancelBooking();

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sage-50 pt-20">
        <div className="h-8 w-8 rounded-full border-2 border-sage-600 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sage-50 pt-24 pb-16">
      <div className="container max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold text-sage-900">My Bookings</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your upcoming and past sessions</p>
          </div>
          <Link href="/booking"
            className="rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
            + Book New
          </Link>
        </div>

        {(!bookings || bookings.length === 0) ? (
          <div className="rounded-2xl border bg-white p-12 text-center shadow-sm">
            <Calendar className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium text-foreground mb-1">No bookings yet</p>
            <p className="text-sm text-muted-foreground mb-6">Book your first session and start your wellness journey.</p>
            <Link href="/booking"
              className="rounded-full bg-sage-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
              Book a Session
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b: Booking) => (
              <div key={b.id} className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-foreground">{(b as any).services?.name}</h3>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${bookingStatusColor(b.status)}`}>
                        {b.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(b.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {formatTime(b.start_time)} – {formatTime(b.end_time)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Trainer: {(b as any).trainers?.users?.name ?? '—'}
                    </p>
                    {b.notes && (
                      <p className="text-xs text-muted-foreground mt-1 italic">&ldquo;{b.notes}&rdquo;</p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-sage-700">${(b as any).services?.price}</p>
                    {!['cancelled', 'completed'].includes(b.status) && (
                      <button onClick={() => cancel(b.id)}
                        className="mt-2 flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition-colors">
                        <X className="h-3 w-3" /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
