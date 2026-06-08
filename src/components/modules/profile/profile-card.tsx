'use client';

import { useQuery } from '@tanstack/react-query';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { USER_ROLE_LABELS } from '@/constants/app.constants';
import { authApi } from '@/lib/api/auth.api';

export function ProfileCard() {
  const { data, isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => authApi.getMe().then(res => res.data.data),
  });

  if (isLoading) {
    return (
      <Card className="max-w-2xl">
        <CardContent className="flex items-start gap-4 p-6">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="space-y-3">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-5 w-16" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data) return null;

  return (
    <Card className="max-w-2xl">
      <CardContent className="flex items-start gap-4 p-6">
        <Avatar className="h-16 w-16">
          <AvatarImage src={data.avatar ?? undefined} />
          <AvatarFallback className="text-lg font-semibold">
            {data.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-3">
          <div>
            <h2 className="text-2xl font-semibold">{data.name}</h2>
            <p className="text-sm text-muted-foreground">{data.email}</p>
          </div>
          <Badge variant="outline">{USER_ROLE_LABELS[data.role]}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
