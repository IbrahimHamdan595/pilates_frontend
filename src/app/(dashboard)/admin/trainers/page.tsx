'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, X, UserCheck, Clock } from 'lucide-react';
import { trainersApi, usersApi } from '@/lib/api';
import { getInitials } from '@/lib/utils';
import type { Trainer, User } from '@/types';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function AdminTrainersPage() {
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [bio, setBio] = useState('');
  const queryClient = useQueryClient();

  const { data: trainers, isLoading } = useQuery<Trainer[]>({
    queryKey: ['admin-trainers'],
    queryFn: trainersApi.list,
  });

  const { data: clientUsers } = useQuery<User[]>({
    queryKey: ['users', 'client'],
    queryFn: () => usersApi.list('client'),
  });

  const { mutate: createTrainer } = useMutation({
    mutationFn: trainersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-trainers'] });
      toast.success('Trainer added');
      setShowModal(false);
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to add trainer'),
  });

  const { mutate: deactivate } = useMutation({
    mutationFn: trainersApi.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-trainers'] });
      toast.success('Trainer deactivated');
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Trainers</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage the trainer team</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
          <Plus className="h-4 w-4" /> Add Trainer
        </button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {(trainers ?? []).map((t: Trainer) => (
            <div key={t.id} className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-sage-200 flex items-center justify-center text-sage-700 font-semibold">
                  {getInitials(t.users?.name ?? 'T')}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground">{t.users?.name}</h3>
                  <p className="text-xs text-muted-foreground">{t.users?.email}</p>
                  {t.specialization && (
                    <p className="text-xs text-sage-600 mt-1">{t.specialization}</p>
                  )}
                </div>
              </div>
              {t.bio && <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{t.bio}</p>}
              {t.years_experience && (
                <p className="text-xs text-muted-foreground mb-3">
                  {t.years_experience} years experience
                </p>
              )}
              <div className="flex gap-2 mt-3">
                <a href={`/admin/trainers/${t.id}`}
                  className="flex-1 text-center text-xs font-medium rounded-lg py-2 bg-sage-50 text-sage-700 hover:bg-sage-100 transition-colors">
                  View Schedule
                </a>
                <button onClick={() => deactivate(t.id)}
                  className="rounded-lg px-3 py-2 text-xs text-red-600 bg-red-50 hover:bg-red-100 transition-colors">
                  Remove
                </button>
              </div>
            </div>
          ))}
          {(trainers ?? []).length === 0 && (
            <div className="col-span-3 py-12 text-center text-muted-foreground">
              No trainers yet. Add your first trainer.
            </div>
          )}
        </div>
      )}

      {/* Add Trainer Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 relative">
            <button onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-heading text-xl font-bold mb-6">Add Trainer</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-1">Select User (Client to promote)</label>
                <select value={userId} onChange={(e) => setUserId(e.target.value)}
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500">
                  <option value="">Select a user…</option>
                  {(clientUsers ?? []).map((u: User) => (
                    <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Specialization</label>
                <input value={specialization} onChange={(e) => setSpecialization(e.target.value)}
                  placeholder="e.g. Reformer & Rehabilitation"
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Bio</label>
                <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500 resize-none" />
              </div>
              <button
                onClick={() => { if (userId) createTrainer({ user_id: userId, specialization, bio }); }}
                disabled={!userId}
                className="w-full rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
                Add Trainer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
