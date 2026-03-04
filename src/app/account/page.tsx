'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/providers/AuthProvider';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

function AccountPage() {
  const params = useSearchParams();
  const mode = params.get('mode') || 'signin';
  const { user, login, register, logout, isAuthenticated } = useAuth();
  const [signinEmail, setSigninEmail] = useState('');
  const [signinPassword, setSigninPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSignin = async () => {
    setStatus(null);
    try {
      await login(signinEmail, signinPassword);
    } catch (error: unknown) {
      setStatus(error instanceof Error ? error.message : 'Unable to sign in.');
    }
  };

  const handleSignup = async () => {
    setStatus(null);
    try {
      await register(signupName, signupEmail, signupPassword);
    } catch (error: unknown) {
      setStatus(error instanceof Error ? error.message : 'Unable to sign up.');
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10 md:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">Account</h1>
        <p className="text-sm text-secondary">Manage your profile, addresses, and order history.</p>
      </header>

      {status && <div className="rounded-lg border border-border bg-white p-4 text-sm text-error">{status}</div>}

      {isAuthenticated && user ? (
        <div className="space-y-4 rounded-lg border border-border p-6">
          <p className="text-sm text-secondary">Signed in as</p>
          <h2 className="text-lg font-semibold text-foreground">{user.name || user.email}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border p-4">
              <p className="text-sm font-semibold">Order history</p>
              <p className="text-sm text-secondary">Your recent orders will appear here.</p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <p className="text-sm font-semibold">Saved addresses</p>
              <p className="text-sm text-secondary">Add shipping and billing addresses for faster checkout.</p>
            </div>
          </div>
          <Button variant="outline" onClick={logout}>
            Log out
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4 rounded-lg border border-border p-6">
            <h2 className="text-lg font-semibold">Sign in</h2>
            <Input
              label="Email"
              placeholder="you@dailyobjects.com"
              value={signinEmail}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSigninEmail(event.target.value)}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={signinPassword}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSigninPassword(event.target.value)}
            />
            <Button onClick={handleSignin}>{mode === 'signin' ? 'Sign in' : 'Continue'}</Button>
          </div>
          <div className="space-y-4 rounded-lg border border-border p-6">
            <h2 className="text-lg font-semibold">Create account</h2>
            <Input
              label="Name"
              placeholder="Your name"
              value={signupName}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSignupName(event.target.value)}
            />
            <Input
              label="Email"
              placeholder="you@dailyobjects.com"
              value={signupEmail}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSignupEmail(event.target.value)}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={signupPassword}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSignupPassword(event.target.value)}
            />
            <Button variant="secondary" onClick={handleSignup}>
              Sign up
            </Button>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold">Wishlist</h2>
        <p className="text-sm text-secondary">Save your favorite DailyObjects pieces for later.</p>
      </div>
    </div>
  );
}

export default AccountPage;
