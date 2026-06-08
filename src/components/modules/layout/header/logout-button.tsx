'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { toast } from 'sonner';

import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/lib/store/auth.store';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/ui/button';
import { clearAuthMarkerCookie } from '@/lib/utils/auth-cookie';

export function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const { mutate: logout, isPending } = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      clearAuthMarkerCookie();
      clearAuth();
      queryClient.clear();
      router.replace(ROUTES.LOGIN);
    },
    onError: () => toast.error('Logout failed'),
  });

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="inline-flex"
      onClick={() => logout()}
      disabled={isPending}
    >
      <LogOut className="mr-2 h-4 w-4" />
      Logout
    </Button>
  );
}
