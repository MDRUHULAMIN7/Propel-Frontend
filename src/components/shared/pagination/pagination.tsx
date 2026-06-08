'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUrlParams } from '@/lib/hooks/use-url-params';
import { PaginationMeta } from '@/types/api.types';
import { cn } from '@/lib/utils/cn';

interface PaginationProps {
  meta: PaginationMeta;
  className?: string;
}

export function Pagination({ meta, className }: PaginationProps) {
  const { setParam, getParam } = useUrlParams();
  const currentPage = Number(getParam('page', '1'));

  if (meta.totalPages <= 1) return null;

  const goToPage = (page: number) => setParam('page', String(page));

  return (
    <div className={cn('flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between', className)}>
      <p className="text-sm text-muted-foreground">
        Showing <span className="font-medium">{(currentPage - 1) * meta.limit + 1}-{Math.min(currentPage * meta.limit, meta.total)}</span> of <span className="font-medium">{meta.total}</span>
      </p>

      <div className="flex flex-wrap items-center gap-1">
        <Button variant="outline" size="icon" className="h-8 w-8" disabled={currentPage <= 1} onClick={() => goToPage(currentPage - 1)}>
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {getPageNumbers(currentPage, meta.totalPages).map((page, idx) => (
          page === '...' ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-muted-foreground">...</span>
          ) : (
            <Button
              key={page}
              variant={page === currentPage ? 'default' : 'outline'}
              size="icon"
              className="h-8 w-8"
              onClick={() => goToPage(Number(page))}
            >
              {page}
            </Button>
          )
        ))}

        <Button variant="outline" size="icon" className="h-8 w-8" disabled={currentPage >= meta.totalPages} onClick={() => goToPage(currentPage + 1)}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}
