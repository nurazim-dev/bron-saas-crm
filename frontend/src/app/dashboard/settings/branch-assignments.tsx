'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getApiErrorMessage } from '@/lib/api/client';

interface Item {
  id: string;
  name: string;
  isActive: boolean;
}
interface Props {
  title: string;
  selected: string[];
  load: () => Promise<Item[]>;
  assign: (id: string, checked: boolean) => Promise<void>;
  disabled: boolean;
}

export function BranchAssignments({ title, selected, load, assign, disabled }: Props) {
  const [open, setOpen] = useState(false);
  const [choices, setChoices] = useState<Item[]>([]);
  const [pending, setPending] = useState(false);
  const [change, setChange] = useState<{ id: string; checked: boolean } | null>(null);
  const [error, setError] = useState('');
  async function toggle() {
    if (open) {
      setOpen(false);
      setError('');
      return;
    }
    setPending(true);
    setError('');
    try {
      setChoices(await load());
      setOpen(true);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setPending(false);
    }
  }
  async function update(id: string, checked: boolean) {
    setPending(true);
    setChange({ id, checked });
    setError('');
    try {
      await assign(id, checked);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setChange(null);
      setPending(false);
    }
  }
  const visible = choices.filter((item) => item.isActive || selected.includes(item.id));
  return (
    <div className="basis-full min-w-0">
      <Button
        variant="secondary"
        size="sm"
        aria-expanded={open}
        disabled={pending || disabled}
        onClick={toggle}
      >
        {title} · {selected.length}
      </Button>
      {open && (
        <fieldset
          disabled={pending || disabled}
          className="mt-3 grid gap-1 rounded-lg border p-2 sm:grid-cols-2"
        >
          <legend className="px-2 text-sm text-muted-foreground">{title} филиала</legend>
          {visible.length === 0 && <p className="p-2 text-sm">Нет доступных вариантов</p>}
          {visible.map((item) => (
            <label
              key={item.id}
              className="flex min-h-11 min-w-0 cursor-pointer items-center gap-3 rounded-md px-3 hover:bg-muted"
            >
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-primary"
                checked={change?.id === item.id ? change.checked : selected.includes(item.id)}
                onChange={(event) => update(item.id, event.currentTarget.checked)}
              />
              <span className="min-w-0 break-words text-sm">
                {item.name}
                {!item.isActive && ' (неактивно)'}
              </span>
            </label>
          ))}
        </fieldset>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
