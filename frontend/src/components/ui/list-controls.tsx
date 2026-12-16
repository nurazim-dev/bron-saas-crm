import { Search } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from './button';
import { Input } from './input';
import { cn } from '@/lib/utils';

export function SearchField({
  label,
  ...props
}: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-[var(--icon-small)] -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input {...props} type="search" aria-label={label} className={cn('pl-9', props.className)} />
    </div>
  );
}

export function Select({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      {...props}
      className={cn(
        'h-[var(--control-height)] min-w-0 rounded-md border border-input bg-card px-3 text-base md:text-sm',
        className,
      )}
    />
  );
}

export function ListState({
  title,
  description,
  action,
  error = false,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  error?: boolean;
}) {
  return (
    <div
      role={error ? 'alert' : 'status'}
      className="grid justify-items-center gap-2 px-4 py-10 text-center text-sm"
    >
      <strong className={error ? 'text-danger' : 'text-foreground'}>{title}</strong>
      {description && <p className="max-w-md text-muted-foreground">{description}</p>}
      {action}
    </div>
  );
}

export function Pagination({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
}) {
  if (total <= 1) return null;
  return (
    <nav
      aria-label="Страницы"
      className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm"
    >
      <span className="text-muted-foreground" aria-live="polite">
        Страница {page} из {total}
      </span>
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          Назад
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={page >= total}
          onClick={() => onChange(page + 1)}
        >
          Вперёд
        </Button>
      </div>
    </nav>
  );
}
