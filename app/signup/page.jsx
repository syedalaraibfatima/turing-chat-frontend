'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Logo from '../../components/Logo';
import { api } from '../../lib/api';

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!agreed) {
      setError('Please accept the terms and conditions');
      return;
    }

    setLoading(true);
    try {
      const { token, user } = await api.signup(email, password);
      localStorage.setItem('token', token);
      localStorage.setItem('email', user.email);
      router.push('/chat');
    } catch (err) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex flex-col px-6 md:px-16 py-10">
        <div className="flex items-center gap-3 mb-20">
          <Logo size={44} />
          <span className="text-2xl font-bold">TuringTech Test</span>
        </div>

        <div className="w-full max-w-md mx-auto md:mx-0 md:ml-8">
          <div className="border border-[var(--color-border-subtle)] rounded-2xl p-8 bg-bg-page">
            <h1 className="text-center text-lg font-semibold mb-6">
              Unlock your edge with TuringTech Test
            </h1>

            {error && (
              <div className="mb-4 text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-subtle)] rounded-lg px-4 py-3 placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-subtle)] rounded-lg px-4 py-3 placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
              />

              <label className="flex items-start gap-2 text-xs text-gray-300 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 accent-white"
                />
                <span>
                  I accept the{' '}
                  <a className="text-[var(--color-accent)] hover:underline" href="#">
                    terms and conditions
                  </a>{' '}
                  and{' '}
                  <a className="text-[var(--color-accent)] hover:underline" href="#">
                    privacy policy
                  </a>
                </span>
              </label>

              <button
                type="submit"
                disabled={loading || !agreed}
                className="w-full mt-3 bg-white text-black rounded-lg py-3 font-medium hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {loading ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-[var(--color-border-subtle)]" />
              <span className="text-xs text-gray-400">Or</span>
              <div className="flex-1 h-px bg-[var(--color-border-subtle)]" />
            </div>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-[var(--color-border-subtle)] rounded-lg py-3 text-sm hover:bg-bg-elevated transition mb-2"
            >
              <GoogleIcon />
              Sign up with Google
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-[var(--color-border-subtle)] rounded-lg py-3 text-sm hover:bg-bg-elevated transition"
            >
              <AppleIcon />
              Sign up with Apple
            </button>

            <p className="text-center text-xs text-gray-400 mt-6">
              Already have an account?{' '}
              <Link href="/login" className="text-[var(--color-accent)] hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden md:block flex-1 bg-bg-elevated/30" />
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.5 6.5 29.5 4.5 24 4.5 12.7 4.5 3.5 13.7 3.5 25S12.7 45.5 24 45.5 44.5 36.3 44.5 25c0-1.5-.1-3-.4-4.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34.5 7 29.5 5 24 5 16.1 5 9.3 9.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 45.5c5.4 0 10.3-2 14-5.4l-6.5-5.5c-2 1.4-4.5 2.4-7.5 2.4-5.3 0-9.7-3.3-11.3-8l-6.6 5.1C9.3 41 16.1 45.5 24 45.5z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.3-4 5.7l6.5 5.5c-.5.5 7.2-5.3 7.2-14.2 0-1.5-.1-3-.4-4.5z"/>
    </svg>
  );
}
function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.05 12.04c-.03-3.07 2.51-4.55 2.62-4.62-1.43-2.09-3.66-2.38-4.45-2.41-1.89-.19-3.69 1.11-4.65 1.11-.96 0-2.45-1.08-4.02-1.05-2.07.03-3.98 1.2-5.04 3.06-2.15 3.72-.55 9.23 1.55 12.26 1.03 1.48 2.26 3.14 3.86 3.08 1.55-.06 2.13-1 4-1 1.86 0 2.39 1 4.02.97 1.66-.03 2.71-1.51 3.72-3 1.18-1.72 1.66-3.39 1.69-3.48-.04-.02-3.25-1.25-3.28-4.92zM14.07 3.4c.85-1.04 1.43-2.47 1.27-3.9-1.23.05-2.72.82-3.6 1.86-.79.92-1.48 2.4-1.3 3.79 1.37.11 2.78-.7 3.63-1.75z"/>
    </svg>
  );
}
