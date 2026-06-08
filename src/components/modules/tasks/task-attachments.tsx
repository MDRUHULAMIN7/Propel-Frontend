'use client';

import { useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Paperclip, FileIcon, Download, Loader2 } from 'lucide-react';

import { TaskAttachment } from '@/types/task.types';
import { taskApi } from '@/lib/api/task.api';
import { taskKeys } from '@/lib/query-keys';
import { Button } from '@/components/ui/button';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function TaskAttachments({
  taskId,
  attachments,
  canUpload,
}: {
  taskId: string;
  attachments: TaskAttachment[];
  canUpload: boolean;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const { mutate: upload, isPending } = useMutation({
    mutationFn: (files: File[]) => taskApi.uploadAttachment(taskId, files),
    onSuccess: ({ data }) => {
      toast.success(data.message || 'Files uploaded');
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
    onError: (err: any) =>
      toast.error(err?.response?.data?.message || 'Upload failed'),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      upload(Array.from(files));
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-muted-foreground">
          Attachments ({attachments.length})
        </h4>
        {canUpload && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileChange}
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.zip,.txt"
            />
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              disabled={isPending}
              onClick={() => fileInputRef.current?.click()}
            >
              {isPending ? (
                <Loader2 className="mr-1 h-3 w-3 animate-spin" />
              ) : (
                <Paperclip className="mr-1 h-3 w-3" />
              )}
              Attach
            </Button>
          </>
        )}
      </div>

      {attachments.length > 0 && (
        <div className="space-y-1">
          {attachments.map((att, i) => (
            <a
              key={i}
              href={att.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md bg-muted/50 px-2 py-1.5 text-xs transition-colors hover:bg-muted"
            >
              <FileIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1 truncate">{att.fileName}</span>
              <span className="shrink-0 text-muted-foreground">
                {formatFileSize(att.fileSize)}
              </span>
              <Download className="h-3 w-3 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
