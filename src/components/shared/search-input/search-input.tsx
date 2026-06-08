'use client';

import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { useUrlParams } from '@/lib/hooks/use-url-params';
import { DEBOUNCE_DELAY } from '@/constants/app.constants';
import { cn } from '@/lib/utils/cn';

interface SearchInputProps {
  placeholder?: string;
  paramKey?: string;
  className?: string;
}

export function SearchInput({
  placeholder = 'Search...',
  paramKey = 'search',
  className,
}: SearchInputProps) {
  const { setParam, getParam, searchParams } = useUrlParams();
  const [value, setValue] = useState(getParam(paramKey) ?? '');
  const debouncedValue = useDebounce(value, DEBOUNCE_DELAY);

  useEffect(() => {
    setParam(paramKey, debouncedValue || null);
  }, [debouncedValue, paramKey, setParam]);

  useEffect(() => {
    setValue(getParam(paramKey) ?? '');
  }, [getParam, paramKey, searchParams]);

  return (
    <div className={cn('relative', className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="pl-9 pr-9"
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
          onClick={() => {
            setValue('');
            setParam(paramKey, null);
          }}
        >
          <X className="h-3 w-3" />
        </Button>
      )}
    </div>
  );
}
