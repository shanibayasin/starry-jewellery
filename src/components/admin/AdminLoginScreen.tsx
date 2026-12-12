'use client';

import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, User, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { ADMIN_IMAGES } from '@/data/adminMockData';
import { AdminBrandLogo } from './AdminBrandLogo';

export function AdminLoginScreen() {
  const router = useRouter();
  const { login } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid admin email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    void login(trimmedEmail, password, rememberMe)
      .then(() => {
        setPassword('');
        router.replace('/admin');
        router.refresh();
      })
      .catch((loginError) => {
        setError(
          loginError instanceof Error
            ? loginError.message
            : 'Unable to sign in. Please check your credentials and try again.'
        );
      })
      .finally(() => setIsSubmitting(false));
  };

  const closeResetInfo = () => {
    setForgotOpen(false);
  };

  const renderResetInfo = () => {
    return (
      <div className="mt-5 space-y-4">
        <p className="text-sm leading-relaxed text-[#5A3E31]">
          Password resets are performed securely from the project terminal. Run
          {' '}<code className="rounded bg-[#F5EBE0] px-1.5 py-0.5">npm run admin:reset-password</code>
          {' '}and follow the prompts. The reset updates the existing MongoDB admin account and never displays or stores the password in plaintext.
        </p>
        <button
          type="button"
          onClick={closeResetInfo}
          className="w-full rounded-xl bg-[#5A2E1B] py-2.5 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214]"
        >
          Back to Login
        </button>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#F7ECE0] flex flex-col items-center justify-center px-4 py-10">
      {/* Soft luxury editorial backdrop inspired by reference */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={ADMIN_IMAGES.ring}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-left opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(247,236,224,0.45) 0%, rgba(255,248,241,0.88) 42%, rgba(247,236,224,0.96) 100%)',
          }}
        />
      </div>

      {/* Centered Ivory Login Card */}
      <div className="relative z-10 w-full max-w-[430px] rounded-2xl border border-[#EADCCB] bg-[#FFFDF9]/95 px-7 py-9 sm:px-10 sm:py-10 shadow-[0_24px_60px_-24px_rgba(59,33,23,0.22)] backdrop-blur-sm">
        <div className="flex flex-col items-center text-center mb-7">
          <AdminBrandLogo variant="dark" size="lg" />
          <h1 className="mt-5 font-sans text-2xl font-bold tracking-tight text-[#3B2117]">
            Admin Login
          </h1>
          <p className="mt-1 text-sm text-[#7A5B4C]">
            Welcome back! Please sign in to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-[#B94A3E]/30 bg-[#B94A3E]/10 px-3.5 py-2.5 text-xs font-medium text-[#8C2E24]">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="admin-email" className="sr-only">
              Email Address
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D5E]" />
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                autoComplete="email"
                className="w-full rounded-xl border border-[#E4D5C7] bg-white py-3 pl-10 pr-4 text-sm text-[#3B2117] placeholder:text-[#A3897C] focus:border-[#5A2E1B] focus:outline-none focus:ring-2 focus:ring-[#D8B878]/35 transition"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="sr-only">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D5E]" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#E4D5C7] bg-white py-3 pl-10 pr-11 text-sm text-[#3B2117] placeholder:text-[#A3897C] focus:border-[#5A2E1B] focus:outline-none focus:ring-2 focus:ring-[#D8B878]/35 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#8C6D5E] hover:bg-[#F5EBE0] hover:text-[#3B2117] transition"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-0.5 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer text-[#5A3E31] select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-[#D4B89E] accent-[#5A2E1B]"
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="font-medium text-[#7A5B4C] hover:text-[#5A2E1B] underline-offset-2 hover:underline transition"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6C3A20] to-[#4E2613] py-3 text-sm font-semibold text-[#FFF8F1] shadow-[0_10px_24px_-8px_rgba(90,46,27,0.55)] hover:from-[#5A2E1B] hover:to-[#3E1D0F] active:scale-[0.99] transition cursor-pointer disabled:cursor-wait disabled:opacity-70"
          >
            <span>{isSubmitting ? 'Signing in…' : 'Login'}</span>
            {!isSubmitting && <ArrowRight className="h-4 w-4" />}
          </button>

        </form>
      </div>

      <p className="relative z-10 mt-6 text-xs text-[#7A5B4C]">
        © 2025 starry. All rights reserved.
      </p>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A150D]/45 px-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#E6D7C8] bg-[#FFFDF9] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                  Reset Admin Password
                </h2>
                <p className="mt-1 text-xs text-[#7A5B4C]">
                  Use the secure project-terminal reset procedure.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#7A5B4C] hover:bg-[#F5EBE0] hover:text-[#3B2117]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {renderResetInfo()}
          </div>
        </div>
      )}
    </div>
  );
}
