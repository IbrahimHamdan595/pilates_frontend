'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, X, Search } from 'lucide-react';
import { usersApi } from '@/lib/api';
import { formatDate, getInitials } from '@/lib/utils';
import { createUserSchema, type CreateUserFormData } from '@/lib/validations';
import type { User } from '@/types';

export default function AdminUsersPage() {
  const [roleFilter, setRoleFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const queryClient = useQueryClient();

  const { data: users, isLoading } = useQuery<User[]>({
    queryKey: ['users', roleFilter],
    queryFn: () => usersApi.list(roleFilter !== 'all' ? roleFilter : undefined),
  });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
  });

  const { mutate: createUser } = useMutation({
    mutationFn: usersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User created');
      setShowModal(false);
      reset();
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to create user'),
  });

  const { mutate: deleteUser } = useMutation({
    mutationFn: usersApi.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User deleted');
    },
    onError: () => toast.error('Failed to delete user'),
  });

  const filtered = (users ?? []).filter((u: User) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  const roleColor: Record<string, string> = {
    admin: 'bg-purple-100 text-purple-700',
    trainer: 'bg-sage-100 text-sage-700',
    client: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Users</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage all clinic users and roles</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 transition-colors">
          <Plus className="h-4 w-4" /> New User
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email…"
            className="w-full pl-9 pr-4 py-2 rounded-lg border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
        </div>
        {['all', 'admin', 'trainer', 'client'].map((r) => (
          <button key={r} onClick={() => setRoleFilter(r)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors
              ${roleFilter === r ? 'bg-sage-600 text-white' : 'bg-muted text-muted-foreground hover:bg-sage-100'}`}>
            {r}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              {['User', 'Email', 'Phone', 'Role', 'Joined', 'Actions'].map((h) => (
                <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide first:pl-6 last:pr-6">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">Loading…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No users found.</td></tr>
            ) : filtered.map((u: User) => (
              <tr key={u.id} className="hover:bg-muted/20">
                <td className="py-3 pl-6 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-sage-200 flex items-center justify-center text-xs font-semibold text-sage-700">
                      {getInitials(u.name)}
                    </div>
                    <span className="font-medium">{u.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{u.email}</td>
                <td className="py-3 px-4 text-muted-foreground">{u.phone ?? '—'}</td>
                <td className="py-3 px-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${roleColor[u.role]}`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{formatDate(u.created_at)}</td>
                <td className="py-3 px-4 pr-6">
                  <div className="flex items-center gap-2">
                    <button onClick={() => deleteUser(u.id)}
                      className="rounded-lg p-1.5 bg-red-100 text-red-700 hover:bg-red-200 transition-colors">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 relative">
            <button onClick={() => { setShowModal(false); reset(); }}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
            <h2 className="font-heading text-xl font-bold mb-6">Create New User</h2>
            <form onSubmit={handleSubmit((d) => createUser(d))} className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-1">Full Name</label>
                <input {...register('name')}
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Email</label>
                <input {...register('email')} type="email"
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Password</label>
                <input {...register('password')} type="password"
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Role</label>
                <select {...register('role')}
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500">
                  <option value="client">Client</option>
                  <option value="trainer">Trainer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Phone (optional)</label>
                <input {...register('phone')}
                  className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500" />
              </div>
              <button type="submit" disabled={isSubmitting}
                className="w-full rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
                {isSubmitting ? 'Creating…' : 'Create User'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
