'use client';

import { AlertCircle, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import { getApiErrorMessage } from '@/lib/api/client';

interface QueryErrorProps {
  error: unknown;
  onRetry?: () => void;
  className?: string;
  compact?: boolean;
}

export function QueryError({ error, onRetry, className, compact }: QueryErrorProps) {
  const message = getApiErrorMessage(error);

  if (compact) {
    return (
      <div className={cn('flex items-center gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive', className)}>
        <AlertCircle className="h-4 w-4 shrink-0" />
        <span className="flex-1 truncate">{message}</span>
        {onRetry && (
          <Button size="icon-sm" variant="ghost" onClick={onRetry} className="text-destructive hover:bg-destructive/10">
            <RefreshCcw className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-10 text-center', className)}>
      <div className="rounded-full bg-destructive/10 p-3">
        <AlertCircle className="h-6 w-6 text-destructive" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">Something went wrong</p>
        <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RefreshCcw className="mr-2 h-4 w-4" />
          Try again
        </Button>
      )}
    </div>
  );
}
