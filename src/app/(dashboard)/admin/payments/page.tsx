'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { DollarSign } from 'lucide-react';
import { paymentsApi } from '@/lib/api';
import { formatCurrency, formatDate, paymentStatusColor } from '@/lib/utils';
import { StatCard } from '@/components/dashboard/StatCard';
import type { Payment } from '@/types';

export default function AdminPaymentsPage() {
  const queryClient = useQueryClient();

  const { data: payments, isLoading } = useQuery<Payment[]>({
    queryKey: ['admin-payments'],
    queryFn: paymentsApi.list,
  });

  const { data: stats } = useQuery({
    queryKey: ['revenue-stats'],
    queryFn: paymentsApi.stats,
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      paymentsApi.list(), // placeholder — use real updateStatus when available
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-payments'] });
      toast.success('Payment status updated');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Payments</h1>
        <p className="text-sm text-muted-foreground mt-1">Revenue and payment records</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard title="Total Revenue" value={formatCurrency(stats?.total ?? 0)} icon={DollarSign}
          iconClassName="bg-green-100 text-green-600" />
        <StatCard title="This Month" value={formatCurrency(stats?.thisMonth ?? 0)} icon={DollarSign}
          iconClassName="bg-sage-100 text-sage-600" />
        <StatCard title="Last Month" value={formatCurrency(stats?.lastMonth ?? 0)} icon={DollarSign}
          iconClassName="bg-blue-100 text-blue-600" />
      </div>

      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              {['Client', 'Amount', 'Method', 'Status', 'Date'].map((h) => (
                <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide first:pl-6 last:pr-6">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">Loading…</td></tr>
            ) : (payments ?? []).length === 0 ? (
              <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">No payments yet.</td></tr>
            ) : (payments ?? []).map((p: Payment) => (
              <tr key={p.id} className="hover:bg-muted/20">
                <td className="py-3 pl-6 pr-4 font-medium">{(p as any).users?.name}</td>
                <td className="py-3 px-4 font-semibold text-sage-700">{formatCurrency(p.amount, p.currency)}</td>
                <td className="py-3 px-4 text-muted-foreground capitalize">{p.method.replace('_', ' ')}</td>
                <td className="py-3 px-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${paymentStatusColor(p.status)}`}>
                    {p.status}
                  </span>
                </td>
                <td className="py-3 px-4 pr-6 text-muted-foreground">
                  {p.paid_at ? formatDate(p.paid_at) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
