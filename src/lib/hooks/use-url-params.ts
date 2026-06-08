'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

// URL params manage করার জন্য — filter, pagination, search
export function useUrlParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const replaceParams = useCallback(
    (params: URLSearchParams) => {
      const next = params.toString();
      const current = searchParams.toString();

      if (next === current) {
        return;
      }

      router.replace(next ? `${pathname}?${next}` : pathname);
    },
    [pathname, router, searchParams],
  );

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
        // Filter change হলে page reset করো
        if (key !== 'page') params.delete('page');
      }

      replaceParams(params);
    },
    [replaceParams, searchParams],
  );

  const setParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === '') params.delete(key);
        else params.set(key, value);
      });

      replaceParams(params);
    },
    [replaceParams, searchParams],
  );

  const getParam = useCallback(
    (key: string, defaultValue?: string): string | null =>
      searchParams.get(key) ?? defaultValue ?? null,
    [searchParams],
  );

  return { setParam, setParams, getParam, searchParams };
}
