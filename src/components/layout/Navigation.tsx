'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const routes = [
  { href: '/', label: 'Home' },
  { href: '/cart', label: 'Cart' },
  { href: '/checkout', label: 'Checkout' },
  { href: '/account', label: 'Account' },
  { href: '/admin', label: 'Admin' }
];

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight"
          aria-label="DailyObjects home"
        >
          DailyObjects
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                'text-sm font-medium text-secondary transition-colors hover:text-foreground',
                pathname === route.href && 'text-foreground'
              )}
            >
              {route.label}
            </Link>
          ))}
          <Link
            href="/account?mode=signin"
            className="text-sm font-medium text-secondary transition-colors hover:text-foreground"
          >
            Sign In
          </Link>
          <Link
            href="/account?mode=signup"
            className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Sign Up
          </Link>
        </nav>
        <button
          className="inline-flex items-center justify-center rounded-md border border-border p-2 md:hidden"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="h-0.5 w-5 bg-foreground" />
          <span className="sr-only">Menu</span>
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="text-sm font-medium text-secondary"
                onClick={() => setOpen(false)}
              >
                {route.label}
              </Link>
            ))}
            <Link
              href="/account?mode=signin"
              className="text-sm font-medium text-secondary"
              onClick={() => setOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/account?mode=signup"
              className="text-sm font-semibold text-primary"
              onClick={() => setOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navigation;
