'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Clock, DollarSign } from 'lucide-react';
import { servicesApi } from '@/lib/api';
import { serviceSchema, type ServiceFormData } from '@/lib/validations';
import type { Service } from '@/types';

export default function AdminServicesPage() {
  const [showModal, setShowModal] = useState(false);
  const [editService, setEditService] = useState<Service | null>(null);
  const queryClient = useQueryClient();

  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ['all-services'],
    queryFn: () => servicesApi.list(),
  });

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
  });

  const openCreate = () => { setEditService(null); reset(); setShowModal(true); };
  const openEdit = (s: Service) => {
    setEditService(s);
    setValue('name', s.name);
    setValue('description', s.description ?? '');
    setValue('price', s.price);
    setValue('duration', s.duration);
    setValue('category', s.category ?? '');
    setShowModal(true);
  };

  const { mutate: saveService } = useMutation({
    mutationFn: (data: ServiceFormData) =>
      editService
        ? servicesApi.update(editService.id, data)
        : servicesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-services'] });
      toast.success(editService ? 'Service updated' : 'Service created');
      setShowModal(false);
      reset();
    },
    onError: () => toast.error('Failed to save service'),
  });

  const { mutate: deleteService } = useMutation({
    mutationFn: servicesApi.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-services'] });
      toast.success('Service deactivated');
    },
  });

  const categoryColors: Record<string, string> = {
    Reformer: 'bg-sage-100 text-sage-700',
    Private: 'bg-gold-100 text-gold-700',
    Rehab: 'bg-blue-100 text-blue-700',
    Group: 'bg-purple-100 text-purple-700',
    Specialised: 'bg-orange-100 text-orange-700',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Services</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage services and pricing</p>
        </div>
        <button onClick={openCreate}
          className="flex items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
          <Plus className="h-4 w-4" /> New Service
        </button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {(services ?? []).map((s: Service) => (
            <div key={s.id} className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className={`text-xs font-medium rounded-full px-2.5 py-0.5 ${categoryColors[s.category ?? ''] ?? 'bg-gray-100 text-gray-600'}`}>
                    {s.category}
                  </span>
                  <h3 className="font-heading text-lg font-semibold mt-2">{s.name}</h3>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => openEdit(s)}
                    className="rounded-lg p-1.5 bg-muted hover:bg-sage-100 transition-colors">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => deleteService(s.id)}
                    className="rounded-lg p-1.5 bg-muted hover:bg-red-100 text-red-600 transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{s.description}</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-sage-700 font-bold">
                  <DollarSign className="h-3.5 w-3.5" />{s.price}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />{s.duration} min
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => { setShowModal(false); reset(); setEditService(null); }}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-heading text-xl font-bold mb-6">{editService ? 'Edit Service' : 'Create Service'}</h2>
            <form onSubmit={handleSubmit((d) => saveService(d))} className="space-y-4">
              {[
                { name: 'name' as const, label: 'Service Name', type: 'text' },
                { name: 'category' as const, label: 'Category', type: 'text' },
              ].map(({ name, label, type }) => (
                <div key={name}>
                  <label className="text-sm font-medium block mb-1">{label}</label>
                  <input {...register(name)} type={type}
                    className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                  {errors[name] && <p className="text-xs text-destructive mt-1">{errors[name]?.message}</p>}
                </div>
              ))}
              <div>
                <label className="text-sm font-medium block mb-1">Description</label>
                <textarea {...register('description')} rows={3}
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium block mb-1">Price ($)</label>
                  <input {...register('price', { valueAsNumber: true })} type="number" step="0.01"
                    className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                  {errors.price && <p className="text-xs text-destructive mt-1">{errors.price.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">Duration (min)</label>
                  <input {...register('duration', { valueAsNumber: true })} type="number"
                    className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                  {errors.duration && <p className="text-xs text-destructive mt-1">{errors.duration.message}</p>}
                </div>
              </div>
              <button type="submit" disabled={isSubmitting}
                className="w-full rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
                {isSubmitting ? 'Saving…' : (editService ? 'Update Service' : 'Create Service')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
