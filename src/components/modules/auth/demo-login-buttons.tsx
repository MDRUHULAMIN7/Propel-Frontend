'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { UserRole } from '@/types/auth.types';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/lib/store/auth.store';
import { getApiErrorMessage } from '@/lib/api/client';
import { ROUTES } from '@/constants/routes';
import { USER_ROLE_LABELS, USER_ROLES } from '@/constants/app.constants';
import { Button } from '@/components/ui/button';
import { Loader2, Shield, Briefcase, User } from 'lucide-react';
import { setAuthMarkerCookie } from '@/lib/utils/auth-cookie';

const DEMO_ROLES: { role: UserRole; label: string; icon: React.ReactNode; variant: 'default' | 'secondary' | 'outline' }[] = [
  { role: USER_ROLES.ADMIN, label: `Demo ${USER_ROLE_LABELS.admin}`, icon: <Shield className="h-4 w-4" />, variant: 'default' },
  { role: USER_ROLES.PROJECT_MANAGER, label: 'Demo PM', icon: <Briefcase className="h-4 w-4" />, variant: 'default' },
  { role: USER_ROLES.TEAM_MEMBER, label: `Demo ${USER_ROLE_LABELS.team_member}`, icon: <User className="h-4 w-4" />, variant: 'default' },
];

export function DemoLoginButtons() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const { mutate: demoLogin, isPending, variables } = useMutation({
    mutationFn: (role: UserRole) => authApi.demoLogin({ role }),
    onSuccess: ({ data }) => {
      if (data.data) {
        setUser(data.data);
        setAuthMarkerCookie(); // set isLoggedIn marker for middleware
        toast.success(data.message);
        router.push(ROUTES.DASHBOARD);
        router.refresh();
      }
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });

  return (
    <div className="flex flex-col gap-2 pt-2">
      {DEMO_ROLES.map(({ role, label, icon, variant }) => (
        <Button
          key={role}
          variant={variant}
          size="sm"
          onClick={() => demoLogin(role)}
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 text-sm"
        >
          {isPending && variables === role
            ? <Loader2 className="h-4 w-4 animate-spin" />
            : icon}
          {label}
        </Button>
      ))}
    </div>
  );
}
