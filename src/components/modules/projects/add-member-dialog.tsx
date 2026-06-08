'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Search, UserCheck } from 'lucide-react';

import { Modal } from '@/components/shared/modal/modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { projectApi } from '@/lib/api/project.api';
import { searchApi } from '@/lib/api/search.api';
import { Badge } from '@/components/ui/badge';
import { USER_ROLE_LABELS } from '@/constants/app.constants';

interface AddMemberDialogProps {
  projectId: string;
  onAdded?: () => void;
}

export function AddMemberDialog({ projectId, onAdded }: AddMemberDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('');

  const debouncedQuery = useDebouncedValue(query, 300);

  const { data, isFetching } = useQuery({
    queryKey: ['member-search', debouncedQuery],
    queryFn: () => searchApi.global(debouncedQuery).then((r) => r.data.data),
    enabled: debouncedQuery.trim().length >= 2,
  });

  useEffect(() => {
    if (!open) {
      setQuery('');
      setSelectedId('');
    }
  }, [open]);

  const users = useMemo(() => data?.users ?? [], [data]);
  const selectedUser = users.find((user) => user._id === selectedId) ?? null;

  useEffect(() => {
    if (debouncedQuery.trim().length < 2) {
      setSelectedId('');
      return;
    }

    if (selectedId && !users.some((user) => user._id === selectedId)) {
      setSelectedId('');
    }
  }, [debouncedQuery, selectedId, users]);

  const { mutate: addMember, isPending } = useMutation({
    mutationFn: (memberId: string) => projectApi.addMember(projectId, memberId),
    onSuccess: ({ data }) => {
      toast.success(data.message);
      setOpen(false);
      setQuery('');
      setSelectedId('');
      onAdded?.();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : 'Failed to add member'),
  });

  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" />
        Add member
      </Button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Add member"
        description="Search by name or email, then choose a user account from the dropdown."
        footer={(
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button
              disabled={isPending || !selectedId.trim()}
              onClick={() => addMember(selectedId.trim())}
            >
              {isPending ? 'Adding...' : 'Add member'}
            </Button>
          </>
        )}
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users..."
              className="pl-9"
            />
          </div>

          <div className="space-y-2">
            {isFetching && <p className="text-sm text-muted-foreground">Searching...</p>}
            <div className="space-y-2">
              <label className="space-y-1.5">
                <span className="text-sm font-medium">Select account</span>
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  disabled={debouncedQuery.trim().length < 2 || isFetching}
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="">
                    {debouncedQuery.trim().length < 2
                      ? 'Type at least 2 characters to search'
                      : 'Select a user'}
                  </option>
                  {users.slice(0, 10).map((user) => (
                    <option key={user._id} value={user._id}>
                      {user.name} - {user.email}
                    </option>
                  ))}
                </select>
              </label>

              {selectedUser && (
                <div className="flex items-center gap-3 rounded-xl border bg-muted/20 px-3 py-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={selectedUser.avatar ?? undefined} />
                    <AvatarFallback className="text-xs">
                      {selectedUser.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{selectedUser.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{selectedUser.email}</p>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-[10px]">
                    {USER_ROLE_LABELS[selectedUser.role]}
                  </Badge>
                </div>
              )}

              {debouncedQuery.length >= 2 && !isFetching && users.length === 0 && (
                <p className="text-sm text-muted-foreground">No matching users found.</p>
              )}
            </div>

            <div className="rounded-xl border border-dashed bg-muted/20 p-3 text-xs text-muted-foreground">
              <UserCheck className="mb-2 h-4 w-4" />
              Search and pick the account directly. No need to paste raw IDs.
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
