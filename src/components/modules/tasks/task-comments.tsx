'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Send, Trash2, Pencil, X, Check } from 'lucide-react';

import { commentApi } from '@/lib/api/comment.api';
import { useAuthStore } from '@/lib/store/auth.store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDate } from '@/lib/utils/format';

export function TaskComments({ taskId }: { taskId: string }) {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  const queryKey = ['comments', taskId];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => commentApi.getByTask(taskId).then((r) => r.data.data),
  });

  const { mutate: createComment, isPending: isCreating } = useMutation({
    mutationFn: () => commentApi.create({ taskId, content }),
    onSuccess: () => {
      setContent('');
      queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to post comment'),
  });

  const { mutate: updateComment } = useMutation({
    mutationFn: (id: string) => commentApi.update(id, { content: editContent }),
    onSuccess: () => {
      setEditingId(null);
      queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to update'),
  });

  const { mutate: deleteComment } = useMutation({
    mutationFn: (id: string) => commentApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Failed to delete'),
  });

  const comments = data ?? [];

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-muted-foreground">
        Comments ({comments.length})
      </h4>

      {isLoading && <p className="text-xs text-muted-foreground">Loading...</p>}

      {comments.length > 0 && (
        <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
          {comments.map((c) => (
            <div key={c._id} className="flex gap-2 rounded-lg bg-muted/50 p-2">
              <Avatar className="h-6 w-6 shrink-0">
                <AvatarImage src={c.author?.avatar ?? undefined} />
                <AvatarFallback className="text-[10px]">
                  {c.author?.name?.slice(0, 2).toUpperCase() ?? '??'}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium">{c.author?.name}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {formatDate(c.createdAt)}
                    {c.isEdited && ' (edited)'}
                  </span>
                </div>

                {editingId === c._id ? (
                  <div className="mt-1 flex items-center gap-1">
                    <Input
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="h-7 text-xs"
                    />
                    <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => updateComment(c._id)}>
                      <Check className="h-3 w-3" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setEditingId(null)}>
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <p className="text-xs text-foreground">{c.content}</p>
                )}
              </div>

              {user?._id === c.author?._id && editingId !== c._id && (
                <div className="flex shrink-0 gap-0.5">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 text-muted-foreground hover:text-foreground"
                    onClick={() => { setEditingId(c._id); setEditContent(c.content); }}
                  >
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 text-muted-foreground hover:text-destructive"
                    onClick={() => deleteComment(c._id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (content.trim()) createComment();
        }}
      >
        <Input
          placeholder="Write a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="h-8 text-xs"
        />
        <Button type="submit" size="icon" className="h-8 w-8 shrink-0" disabled={!content.trim() || isCreating}>
          <Send className="h-3.5 w-3.5" />
        </Button>
      </form>
    </div>
  );
}
