import Link from 'next/link';
import { Metadata } from 'next';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-2xl border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
          <span className="text-xl font-bold">404</span>
        </div>
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href={ROUTES.DASHBOARD}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            Go to dashboard
          </Link>
          <Link
            href={ROUTES.LOGIN}
            className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium"
          >
            Go to login
          </Link>
        </div>
      </div>
    </div>
  );
}
