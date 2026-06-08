import { cn } from '@/lib/utils/cn';
import { EmptyState } from '@/components/shared/empty/empty-state';
import { TableSkeleton } from '@/components/shared/skeletons/table-skeleton';
import { FolderKanban } from 'lucide-react';

export interface DataTableColumn<T> {
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function DataTable<T>({
  data,
  columns,
  isLoading,
  emptyTitle = 'No data found',
  emptyDescription = 'Try adjusting your filters or add a new record.',
  className,
}: DataTableProps<T>) {
  if (isLoading) return <TableSkeleton rows={6} columns={columns.length} />;

  if (!data.length) {
    return (
      <EmptyState
        icon={FolderKanban}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className={cn('overflow-hidden rounded-xl border bg-card', className)}>
      <table className="w-full text-sm">
        <thead className="bg-muted/40">
          <tr>
            {columns.map((column, index) => (
              <th key={index} className={cn('px-4 py-3 text-left font-medium text-muted-foreground', column.className)}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="transition-colors hover:bg-muted/30">
              {columns.map((column, columnIndex) => (
                <td key={columnIndex} className={cn('px-4 py-3 align-top', column.className)}>
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
