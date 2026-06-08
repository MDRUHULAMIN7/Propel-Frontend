'use client';

import { useUrlParams } from '@/lib/hooks/use-url-params';
import { PROJECT_STATUS } from '@/constants/app.constants';
import { Button } from '@/components/ui/button';

const STATUS_OPTIONS = ['All', ...Object.values(PROJECT_STATUS)];

export function ProjectFilters() {
  const { getParam, setParam } = useUrlParams();
  const currentStatus = getParam('status') ?? 'All';

  return (
    <div className="flex items-center gap-2">
      <select
        value={currentStatus}
        onChange={(e) => setParam('status', e.target.value === 'All' ? null : e.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>{status}</option>
        ))}
      </select>
      {currentStatus !== 'All' && (
        <Button variant="outline" size="sm" onClick={() => setParam('status', null)}>
          Clear
        </Button>
      )}
    </div>
  );
}
