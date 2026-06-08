'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useSocket } from '@/lib/providers/socket-provider';
import { useAuthStore } from '@/lib/store/auth.store';
import { notificationApi } from '@/lib/api/notification.api';
import { notificationKeys } from '@/lib/query-keys';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils/cn';

const playNotificationSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const playTone = (freq: number, startTime: number) => {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, startTime);
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.3);
    };

    const now = audioCtx.currentTime;
    playTone(659.25, now);       // E5
    playTone(880.00, now + 0.1); // A5
  } catch (error) {
    console.error('Error playing sound:', error);
  }
};

export function NotificationBell() {
  const socket = useSocket();
  const user = useAuthStore((s) => s.user);
  const [liveCount, setLiveCount] = useState(0);

  const { data } = useQuery({
    queryKey: notificationKeys.list({ limit: 1 }),
    queryFn: () => notificationApi.getAll({ limit: 1 }).then((r) => r.data),
    enabled: !!user,
  });

  const unreadCount = (data?.meta as { unreadCount?: number } | undefined)?.unreadCount ?? 0;

  useEffect(() => {
    setLiveCount(0);
  }, [unreadCount]);

  useEffect(() => {
    if (!socket) return;
    const handler = () => {
      setLiveCount((value) => value + 1);
      playNotificationSound();
    };
    socket.on('notification', handler);
    return () => {
      socket.off('notification', handler);
    };
  }, [socket]);

  const totalUnread = unreadCount + liveCount;

  return (
    <Link
      href={ROUTES.NOTIFICATIONS}
      aria-label="Notifications"
      className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-muted"
    >
      <Bell className="h-4 w-4" />
      {totalUnread > 0 && (
        <span className={cn('absolute -right-1 -top-1 min-w-4 rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-destructive-foreground')}>
          {totalUnread > 9 ? '9+' : totalUnread}
        </span>
      )}
    </Link>
  );
}
