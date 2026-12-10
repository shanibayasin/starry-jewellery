'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShieldAlert } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import type { AuthUser } from '@/types/store';

const signInSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type SignInValues = z.infer<typeof signInSchema>;

function SignInFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const unauthorized = searchParams.get('unauthorized') === '1';
  const { setAuthUser, refreshAuth, notify } = useStore();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: SignInValues) => {
    setServerError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { user?: AuthUser; error?: string };
      if (!res.ok || !data.user) {
        setServerError(data.error || 'Unable to sign in.');
        return;
      }

      setAuthUser(data.user);
      await refreshAuth();
      notify(`Welcome back, ${data.user.name}.`);
      router.push(data.user.role === 'admin' ? '/admin' : '/shop');
    } catch {
      setServerError('Network error while signing in. Please try again.');
    }
  };

  return (
    <div className="bg-[#F8F5EF] min-h-[80vh] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#171411]/10 rounded-sm p-8 sm:p-10 space-y-6">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97706]">
            Client Portal
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411]">
            Sign In
          </h1>
          <p className="text-sm text-[#77716A]">
            Access your saved pieces, order history, and account portal.
          </p>
        </div>

        {unauthorized && (
          <div className="p-3.5 bg-[#EDE5D8] border border-[#D97706]/35 rounded-sm flex items-start gap-2.5 text-xs text-[#171411]">
            <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <span>Administrator privileges are required to access the Admin Dashboard.</span>
          </div>
        )}

        {serverError && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="signin-email" className="text-xs font-semibold text-[#171411]">
              Email Address
            </label>
            <input
              id="signin-email"
              type="email"
              {...register('email')}
              placeholder="name@example.com"
              className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
            />
            {errors.email && (
              <p className="text-xs text-red-700">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signin-password" className="text-xs font-semibold text-[#171411]">
              Password
            </label>
            <input
              id="signin-password"
              type="password"
              {...register('password')}
              placeholder="Enter your password"
              className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
            />
            {errors.password && (
              <p className="text-xs text-red-700">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 bg-[#171411] text-[#FFFFFF] hover:bg-[#D97706] text-sm font-semibold rounded-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="space-y-2 text-center text-xs text-[#77716A]">
          <p>
            New to STARRY Jewels &amp; Accessories?{' '}
            <Link href="/sign-up" className="font-semibold text-[#171411] hover:text-[#D97706]">
              Create an Account
            </Link>
          </p>
          <p>
            Managing the store?{' '}
            <Link href="/admin" className="font-semibold text-[#D97706] hover:underline">
              Open Admin Portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh] bg-[#F8F5EF]" />}>
      <SignInFormContent />
    </Suspense>
  );
}
