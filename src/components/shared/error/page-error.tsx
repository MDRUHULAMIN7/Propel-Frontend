'use client';

import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

interface PageErrorProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function PageError({
  title = 'We could not load this page',
  description = 'Please try again in a moment.',
  onRetry,
  className,
}: PageErrorProps) {
  return (
    <div className={cn('flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center', className)}>
      <div className="rounded-full bg-amber-500/10 p-4">
        <AlertTriangle className="h-7 w-7 text-amber-600" />
      </div>
      <div className="space-y-1">
        <p className="text-lg font-semibold">{title}</p>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          Retry
        </Button>
      )}
    </div>
  );
}
