'use client';

import Button from '@/components/ui/Button';

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center gap-4 px-4 py-10 text-center">
      <h1 className="text-3xl font-semibold text-foreground">Something went wrong</h1>
      <p className="text-sm text-secondary">{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
