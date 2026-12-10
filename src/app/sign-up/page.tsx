'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PAKISTAN_CITIES } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import type { AuthUser } from '@/types/store';

const signUpSchema = z.object({
  name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please enter a valid email address'),
  city: z.string().trim().min(2),
  phone: z.string().trim().max(30).optional(),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
});

type SignUpValues = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
  const router = useRouter();
  const { setAuthUser, refreshAuth, notify } = useStore();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      city: 'Lahore',
      phone: '',
      password: '',
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    setServerError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { user?: AuthUser; error?: string };
      if (!res.ok || !data.user) {
        setServerError(data.error || 'Could not create account.');
        return;
      }

      setAuthUser(data.user);
      await refreshAuth();
      notify(`Welcome to STARRY Jewels & Accessories, ${data.user.name}.`);
      router.push('/shop');
    } catch {
      setServerError('Network error while creating your account.');
    }
  };

  return (
    <div className="bg-[#F8F5EF] min-h-[80vh] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#171411]/10 rounded-sm p-8 sm:p-10 space-y-6">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A2E1B]">
            STARRY Membership
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411]">
            Create Account
          </h1>
          <p className="text-sm text-[#77716A]">
            Join for synchronized wishlists, faster checkout, and Pakistan delivery tracking.
          </p>
        </div>

        {serverError && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="signup-name" className="text-xs font-semibold text-[#171411]">
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              {...register('name')}
              placeholder="e.g. Zara Mansoor"
              className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
            />
            {errors.name && <p className="text-xs text-red-700">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-email" className="text-xs font-semibold text-[#171411]">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              {...register('email')}
              placeholder="name@example.com"
              className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
            />
            {errors.email && <p className="text-xs text-red-700">{errors.email.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="signup-city" className="text-xs font-semibold text-[#171411]">
                City (Pakistan)
              </label>
              <select
                id="signup-city"
                {...register('city')}
                className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
              >
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="signup-phone" className="text-xs font-semibold text-[#171411]">
                Mobile (Optional)
              </label>
              <input
                id="signup-phone"
                type="tel"
                {...register('phone')}
                placeholder="+92 300 ..."
                className="w-full h-11 px-3.5 text-sm bg-[#F8F5EF] border border-[#171411]/15 rounded-sm focus:border-[#D97706] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-password" className="text-xs font-semibold text-[#171411]">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              {...register('password')}
              placeholder="Create a password (min. 6 characters)"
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
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-xs text-[#77716A]">
          Already registered?{' '}
          <Link href="/sign-in" className="font-semibold text-[#171411] hover:text-[#D97706]">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
