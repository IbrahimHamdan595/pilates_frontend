'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';
import { authApi } from '@/lib/api';
import { createClient } from '@/lib/supabase/client';
import { registerSchema, type RegisterFormData } from '@/lib/validations';

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await authApi.register(data);

      // Sign in immediately after registration
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (!error && authData.session) {
        localStorage.setItem('access_token', authData.session.access_token);
      }

      toast.success('Account created! Welcome to Pelates.');
      router.push('/');
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Registration failed';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-sage-900">Create account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Join Pelates and start your wellness journey.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm font-medium block mb-1.5">Full Name</label>
          <input {...register('name')} autoComplete="name"
            className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
            placeholder="Sara Malik" />
          {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium block mb-1.5">Email</label>
          <input {...register('email')} type="email" autoComplete="email"
            className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
            placeholder="you@example.com" />
          {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium block mb-1.5">Phone (optional)</label>
          <input {...register('phone')} type="tel" autoComplete="tel"
            className="w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
            placeholder="+961 70 000 000" />
        </div>

        <div>
          <label className="text-sm font-medium block mb-1.5">Password</label>
          <div className="relative">
            <input {...register('password')} type={showPass ? 'text' : 'password'} autoComplete="new-password"
              className="w-full rounded-lg border bg-white px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-sage-500"
              placeholder="At least 8 characters" />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
        </div>

        <button type="submit" disabled={isSubmitting}
          className="w-full rounded-full bg-sage-600 py-3 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60 transition-colors">
          {isSubmitting ? 'Creating account…' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-sage-700 hover:text-sage-600">
          Sign in
        </Link>
      </p>
    </div>
  );
}
