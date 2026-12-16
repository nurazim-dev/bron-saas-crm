'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getApiErrorMessage } from '@/lib/api/client';
import { saveBranchSchedule, type Branch, type BranchInterval } from '@/lib/api/company.api';

const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const pad = (n: number) => String(n).padStart(2, '0');
const toTime = (n: number) => pad(Math.floor(n / 60)) + ':' + pad(n % 60);
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
interface Props {
  branch: Branch;
  onSave: (result: Branch) => void;
  disabled: boolean;
}

export function BranchSchedule({ branch, onSave, disabled }: Props) {
  const [open, setOpen] = useState(false);
  const [hours, setHours] = useState(branch.hours);
  const [closed, setClosed] = useState(branch.closedDates);
  const [date, setDate] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  function change(index: number, patch: Partial<BranchInterval>) {
    setHours(hours.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (
      hours.some(
        (h, i) =>
          h.startMin >= h.endMin ||
          hours
            .slice(0, i)
            .some(
              (o) => o.dayOfWeek === h.dayOfWeek && o.startMin < h.endMin && h.startMin < o.endMin,
            ),
      )
    ) {
      setError('Проверьте время начала и конца смен. Интервалы одного дня не должны пересекаться.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const result = await saveBranchSchedule(
        branch.id,
        branch.scheduleVersion,
        hours,
        date ? [...new Set([...closed, date])] : closed,
      );
      onSave(result);
      setOpen(false);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-w-0 basis-full">
      <Button
        size="sm"
        variant="secondary"
        disabled={disabled || busy}
        aria-expanded={open}
        onClick={() => {
          setHours(branch.hours);
          setClosed(branch.closedDates);
          setDate('');
          setError('');
          setOpen(!open);
        }}
      >
        График · {branch.hours.length}
      </Button>
      {open && (
        <form className="mt-3" onSubmit={submit}>
          <fieldset disabled={disabled || busy} className="min-w-0 space-y-3 rounded-lg border p-3">
            <legend className="px-2 text-sm font-medium">Рабочие часы · {branch.timezone}</legend>
            <p className="text-sm text-muted-foreground">
              Дни без смен закрыты. Для перерыва добавьте две смены. Окончание в 00:00 означает
              полночь следующего дня.
            </p>
            {hours.map((h, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2">
                <select
                  className="h-10 rounded-md border bg-background px-2 text-sm"
                  aria-label={'День смены ' + (i + 1)}
                  value={h.dayOfWeek}
                  onChange={(e) => change(i, { dayOfWeek: Number(e.target.value) })}
                >
                  {days.map((day, k) => (
                    <option key={day} value={k + 1}>
                      {day}
                    </option>
                  ))}
                </select>
                <Input
                  aria-label={'Начало смены ' + (i + 1)}
                  type="time"
                  required
                  className="w-28"
                  value={toTime(h.startMin)}
                  onChange={(e) => change(i, { startMin: minutes(e.target.value) })}
                />
                <Input
                  aria-label={'Конец смены ' + (i + 1)}
                  type="time"
                  required
                  className="w-28"
                  value={toTime(h.endMin % 1440)}
                  onChange={(e) => change(i, { endMin: minutes(e.target.value) || 1440 })}
                />
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={'Удалить смену ' + (i + 1)}
                  onClick={() => setHours(hours.filter((_, j) => i !== j))}
                >
                  Удалить
                </Button>
              </div>
            ))}
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={hours.length >= 84}
              onClick={() =>
                setHours([
                  ...hours,
                  {
                    dayOfWeek:
                      days.findIndex((_, i) => !hours.some((h) => h.dayOfWeek === i + 1)) + 1 || 1,
                    startMin: 540,
                    endMin: 1080,
                  },
                ])
              }
            >
              Добавить смену
            </Button>
            <div className="flex flex-wrap items-end gap-2 border-t pt-3">
              <label className="text-sm">
                Выходной день
                <Input
                  className="mt-1 w-44"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <Button
                type="button"
                variant="outline"
                disabled={!date || closed.includes(date)}
                onClick={() => {
                  setClosed([...closed, date].sort());
                  setDate('');
                }}
              >
                Добавить дату
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {closed.map((d) => (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  key={d}
                  aria-label={'Убрать выходной ' + d}
                  onClick={() => setClosed(closed.filter((v) => v !== d))}
                >
                  {d} ×
                </Button>
              ))}
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit">Сохранить график</Button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
