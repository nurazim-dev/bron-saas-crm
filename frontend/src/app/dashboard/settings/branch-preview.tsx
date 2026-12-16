'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getStaffAvailability } from '@/lib/api/appointments.api';
import { getApiErrorMessage } from '@/lib/api/client';
import type { Branch } from '@/lib/api/company.api';
import { listServices } from '@/lib/api/services.api';
import { listStaff } from '@/lib/api/staff.api';
import { getTodayLocalDateInTz } from '@/lib/datetime';
import type { AvailabilityDto } from '@/types/api';

type Pair = { masterId: string; serviceId: string; label: string };

export function BranchPreview({ branch }: { branch: Branch }) {
  const [pairs, setPairs] = useState<Pair[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [slots, setSlots] = useState<AvailabilityDto | null>(null);
  const [error, setError] = useState('');
  async function toggle() {
    setSlots(null);
    setError('');
    if (pairs) {
      setPairs(null);
      return;
    }
    setBusy(true);
    try {
      const [staff, services] = await Promise.all([listStaff(), listServices()]);
      const options = staff
        .filter(
          (m) => m.isActive && m.isBookable && branch.staff.some((link) => link.userId === m.id),
        )
        .flatMap((m) =>
          services
            .filter(
              (s) =>
                s.isActive &&
                m.serviceIds.includes(s.id) &&
                branch.services.some((link) => link.serviceId === s.id),
            )
            .map((s) => ({ masterId: m.id, serviceId: s.id, label: m.name + ' · ' + s.name })),
        );
      setPairs(options);
    } catch (e) {
      setError(getApiErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  async function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = new FormData(event.currentTarget);
    const pair = pairs?.[Number(input.get('pair'))];
    if (!pair) return;
    setSlots(null);
    setError('');
    setBusy(true);
    try {
      setSlots(
        await getStaffAvailability({
          branchId: branch.id,
          date: String(input.get('date')),
          masterId: pair.masterId,
          serviceId: pair.serviceId,
        }),
      );
    } catch (e) {
      setError(getApiErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-w-0 basis-full space-y-3">
      <Button size="sm" variant="outline" disabled={busy} onClick={toggle} aria-expanded={!!pairs}>
        Проверить доступность
      </Button>
      {pairs &&
        (pairs.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Назначьте филиалу мастера и услугу, которую он оказывает.
          </p>
        ) : (
          <form
            onSubmit={preview}
            onChange={() => {
              setSlots(null);
              setError('');
            }}
          >
            <fieldset disabled={busy} className="min-w-0 space-y-3 rounded-lg border p-3 text-sm">
              <legend className="px-2 font-medium">Предпросмотр · {branch.timezone}</legend>
              <label className="block">
                Мастер и услуга
                <select
                  name="pair"
                  className="mt-1 block h-10 w-full min-w-0 rounded-md border bg-background px-2"
                >
                  {pairs.map((p, i) => (
                    <option key={p.masterId + p.serviceId} value={i}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                Дата визита
                <Input
                  type="date"
                  name="date"
                  defaultValue={getTodayLocalDateInTz(branch.timezone)}
                  required
                  className="mt-1 w-44"
                />
              </label>
              <Button type="submit" size="sm">
                Показать время
              </Button>
              {slots && (
                <div role="status" className="flex flex-wrap gap-2">
                  {slots.slots.length
                    ? slots.slots.map((slot) => (
                        <time
                          key={slot.startAt}
                          dateTime={slot.startAt}
                          className="rounded-md bg-muted px-3 py-2 font-medium tabular-nums"
                        >
                          {slot.label}
                        </time>
                      ))
                    : 'Свободного времени нет'}
                </div>
              )}
            </fieldset>
          </form>
        ))}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
