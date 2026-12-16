import { CalendarDays, ChevronRight } from 'lucide-react';
import {
  extractLocalDateAndTime,
  formatLocalDateRussian,
  formatTimeInCompanyTz,
} from '@/lib/datetime';
import { formatPriceKgs, ru } from '@/lib/i18n/ru';
import type { AppointmentDto } from '@/types/api';

interface Props {
  appointments: AppointmentDto[];
  timezone: string;
  onDay: (date: string) => void;
  onAppointment: (appointment: AppointmentDto) => void;
}

export function Agenda({ appointments, timezone, onDay, onAppointment }: Props) {
  const grouped = new Map<string, AppointmentDto[]>();
  for (const item of [...appointments].sort(
    (a, b) => a.startAt.localeCompare(b.startAt) || a.id.localeCompare(b.id),
  )) {
    const date = extractLocalDateAndTime(item.startAt, timezone).date;
    const rows = grouped.get(date) ?? [];
    rows.push(item);
    grouped.set(date, rows);
  }
  return (
    <section aria-label="Список визитов" className="space-y-4">
      {grouped.size === 0 && (
        <div className="rounded-xl border bg-card px-4 py-10 text-center">
          <CalendarDays aria-hidden className="mx-auto mb-3 size-7 text-muted-foreground" />
          <p className="font-semibold">Нет записей за семь дней</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Выберите другую дату или измените фильтры.
          </p>
        </div>
      )}
      {[...grouped].map(([date, rows]) => (
        <div key={date} className="overflow-hidden rounded-xl border bg-card">
          <button
            type="button"
            className="flex min-h-12 w-full items-center justify-between gap-3 border-b bg-muted/60 px-4 text-left text-sm font-semibold hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            onClick={() => onDay(date)}
          >
            <span className="capitalize">{formatLocalDateRussian(date, timezone)}</span>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              Визитов · {rows.length}
              <ChevronRight aria-hidden className="size-4" />
            </span>
          </button>
          <ul className="divide-y">
            {rows.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onAppointment(item)}
                  className="grid w-full grid-cols-[4rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1 px-4 py-4 text-left transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:grid-cols-[5rem_minmax(0,1fr)_auto_7rem] sm:items-center"
                >
                  <span className="row-span-2 flex flex-col text-base font-semibold tabular-nums sm:row-auto">
                    <time dateTime={item.startAt}>
                      {formatTimeInCompanyTz(item.startAt, timezone)}
                    </time>
                    <time
                      className="text-xs font-normal text-muted-foreground"
                      dateTime={item.endAt}
                    >
                      {formatTimeInCompanyTz(item.endAt, timezone)}
                    </time>
                  </span>
                  <span className="min-w-0 break-words">
                    <span className="block font-semibold">{item.clientName}</span>
                    <span className="block text-sm text-muted-foreground">
                      {item.service.name} · {item.master.name}
                    </span>
                  </span>
                  <span className="w-fit rounded-md bg-muted px-2 py-1 text-xs font-medium">
                    {ru.appointmentStatuses[item.status]}
                  </span>
                  <span className="col-start-2 text-sm font-medium tabular-nums sm:col-start-auto sm:text-right">
                    {formatPriceKgs(item.price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
