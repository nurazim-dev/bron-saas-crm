'use client';
import { useState, useEffect, type FormEvent } from 'react';
import { BranchPreview } from './branch-preview';
import { BranchSchedule } from './branch-schedule';
import { BranchAssignments } from './branch-assignments';
import { listServices } from '@/lib/api/services.api';
import { listStaff } from '@/lib/api/staff.api';
import { MapPin, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  assignBranchService,
  assignBranchStaff,
  archiveBranch,
  loadBranches,
  saveBranch,
  type Branch,
  type BranchDetails,
} from '@/lib/api/company.api';
import { getApiErrorMessage } from '@/lib/api/client';

export function BranchSettings({ company }: { company: BranchDetails }) {
  const [items, setItems] = useState<Branch[] | null>(null);
  const [editing, setEditing] = useState<Branch | 'new' | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    loadBranches()
      .then((rows) => {
        if (active) setItems(rows);
      })
      .catch((e) => {
        if (active) setError(getApiErrorMessage(e));
      });
    return () => {
      active = false;
    };
  }, [attempt]);
  const current = editing === 'new' ? null : editing;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    setBusy(true);
    setError('');
    try {
      const saved = await saveBranch(
        {
          name: field('name'),
          address: field('address'),
          phone: field('phone') || null,
          timezone: field('timezone'),
        },
        current?.id,
      );
      setItems((rows) => [...(rows ?? []).filter((r) => r.id !== saved.id), saved]);
      setEditing(null);
    } catch (e) {
      setError(getApiErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  async function archive(id: string) {
    setBusy(true);
    setError('');
    try {
      await archiveBranch(id);
      setItems((rows) => rows?.filter((r) => r.id !== id) ?? []);
      setConfirm(null);
    } catch (e) {
      setError(getApiErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Card id="branches">
      <CardHeader>
        <CardTitle>Филиалы</CardTitle>
        <CardDescription>
          Основной адрес меняется в профиле компании. Дополнительные адреса видны только владельцу.
          Онлайн-запись по ним пока закрыта.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!items && !error && <p role="status">Загружаем адреса…</p>}
        {items?.map((row) => {
          const info = row.isPrimary ? company : row;
          return (
            <div key={row.id} className="flex flex-wrap items-center gap-3 border-b pb-4">
              <MapPin className="size-5 text-primary" aria-hidden />
              <div className="min-w-0 flex-1 basis-44 break-words">
                <p className="font-medium">{info.name}</p>
                <p className="text-sm text-muted-foreground">
                  {[info.address, info.phone, info.timezone].filter(Boolean).join(' · ')}
                </p>
              </div>
              {row.isPrimary ? (
                <span className="text-sm font-medium text-primary">Основной</span>
              ) : (
                !editing && (
                  <div className="flex flex-wrap gap-2">
                    {confirm === row.id ? (
                      <>
                        <Button variant="outline" disabled={busy} onClick={() => setConfirm(null)}>
                          Отмена
                        </Button>
                        <Button
                          variant="destructive"
                          disabled={busy}
                          onClick={() => archive(row.id)}
                        >
                          Подтвердить архивирование
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          disabled={!!confirm}
                          onClick={() => {
                            setError('');
                            setEditing(row);
                          }}
                        >
                          Изменить
                        </Button>
                        <Button
                          variant="ghost"
                          disabled={!!confirm}
                          onClick={() => setConfirm(row.id)}
                        >
                          В архив
                        </Button>
                      </>
                    )}
                  </div>
                )
              )}
              {!row.isPrimary && !editing && (
                <BranchAssignments
                  title="Сотрудники"
                  selected={row.staff.map((s) => s.userId)}
                  load={listStaff}
                  disabled={!!confirm}
                  assign={async (userId, checked) => {
                    await assignBranchStaff(row.id, userId, checked);
                    setItems(
                      (rows) =>
                        rows?.map((item) =>
                          item.id !== row.id
                            ? item
                            : {
                                ...item,
                                staff: checked
                                  ? [...item.staff, { userId }]
                                  : item.staff.filter((s) => s.userId !== userId),
                              },
                        ) ?? [],
                    );
                  }}
                />
              )}
              {!row.isPrimary && !editing && (
                <BranchAssignments
                  title="Услуги"
                  selected={row.services.map((s) => s.serviceId)}
                  load={listServices}
                  disabled={!!confirm}
                  assign={async (serviceId, checked) => {
                    await assignBranchService(row.id, serviceId, checked);
                    setItems(
                      (rows) =>
                        rows?.map((item) =>
                          item.id !== row.id
                            ? item
                            : {
                                ...item,
                                services: checked
                                  ? [...item.services, { serviceId }]
                                  : item.services.filter((s) => s.serviceId !== serviceId),
                              },
                        ) ?? [],
                    );
                  }}
                />
              )}
              {!row.isPrimary && !editing && (
                <BranchSchedule
                  branch={row}
                  disabled={!!confirm}
                  onSave={(saved) =>
                    setItems(
                      (rows) =>
                        rows?.map((item) =>
                          item.id === saved.id
                            ? {
                                ...item,
                                hours: saved.hours,
                                closedDates: saved.closedDates,
                                scheduleVersion: saved.scheduleVersion,
                              }
                            : item,
                        ) ?? [],
                    )
                  }
                />
              )}
              {!row.isPrimary && !editing && !confirm && (
                <BranchPreview
                  branch={row}
                  key={JSON.stringify([row.scheduleVersion, row.timezone, row.staff, row.services])}
                />
              )}
            </div>
          );
        })}
        {editing ? (
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ['name', 'Название филиала', current?.name, 100],
                ['address', 'Адрес филиала', current?.address, 300],
                ['phone', 'Телефон филиала', current?.phone, 40],
                ['timezone', 'Часовой пояс филиала', current?.timezone ?? company.timezone, 100],
              ] as const
            ).map(([id, label, value, max]) => (
              <div className="space-y-2" key={id}>
                <Label htmlFor={'branch-' + id}>{label}</Label>
                <Input
                  id={'branch-' + id}
                  name={id}
                  defaultValue={value ?? ''}
                  required={id !== 'phone'}
                  minLength={2}
                  maxLength={max}
                  type={id === 'phone' ? 'tel' : 'text'}
                />
              </div>
            ))}
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <Button disabled={busy}>Сохранить филиал</Button>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => {
                  setEditing(null);
                  setError('');
                }}
              >
                Отмена
              </Button>
            </div>
          </form>
        ) : (
          items && (
            <Button
              disabled={!!confirm}
              variant="outline"
              onClick={() => {
                setError('');
                setEditing('new');
              }}
            >
              <Plus />
              Добавить филиал
            </Button>
          )
        )}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        {!items && error && (
          <Button
            variant="outline"
            onClick={() => {
              setError('');
              retry(attempt + 1);
            }}
          >
            Повторить
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
