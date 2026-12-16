'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { getApiErrorMessage } from '@/lib/api/client';
import {
  getExpenses,
  recordExpense,
  voidExpense,
  type ExpensePage,
  type BusinessPaymentsSummaryDto,
  type ExpenseDto,
} from '@/lib/api/payments.api';
import { formatPriceKgs } from '@/lib/i18n/ru';

export function ExpensePanel({
  summary,
  today,
  onChange,
}: {
  summary: BusinessPaymentsSummaryDto;
  today: string;
  onChange: () => void;
}) {
  const { from, to } = summary.period;
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<ExpensePage | null>(null);
  const [failure, setFailure] = useState('');
  const [dialog, setDialog] = useState<ExpenseDto | 'create' | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const attempt = useRef<{ key: string; requestId: string } | null>(null);
  useEffect(() => {
    let cancelled = false;
    void getExpenses(from, to, page)
      .then((res) => {
        if (!cancelled) {
          setResult(res);
          setFailure('');
        }
      })
      .catch((err) => {
        if (!cancelled) setFailure(getApiErrorMessage(err));
      });
    return () => {
      cancelled = true;
    };
  }, [from, to, page, summary]);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dialog || busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      if (dialog === 'create') {
        const payload = {
          category: String(form.get('category')).trim(),
          amount: String(form.get('amount')).trim().replace(',', '.'),
          spentOn: String(form.get('spentOn')),
        };
        const key = JSON.stringify(payload);
        if (attempt.current?.key !== key) attempt.current = { key, requestId: crypto.randomUUID() };
        await recordExpense(payload, attempt.current.requestId);
        attempt.current = null;
      } else await voidExpense(dialog.id, String(form.get('reason')));
      setDialog(null);
      setPage(1);
      onChange();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Card>
      <CardHeader className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle className="text-base">
            Расходы за период · {formatPriceKgs(summary.recordedExpenses)}
          </CardTitle>
          <CardDescription className="mt-1">
            После возвратов и записанных расходов остаётся{' '}
            <strong data-testid="after-expenses">{formatPriceKgs(summary.netAfterExpenses)}</strong>
          </CardDescription>
          <p className="mt-1 text-xs text-muted-foreground">
            По данным ручного учёта за выбранные даты. Фильтр статуса действует только на список
            платежей.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setError('');
            setDialog('create');
          }}
        >
          Добавить расход
        </Button>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {failure ? (
          <div role="alert">
            {failure}{' '}
            <Button variant="outline" onClick={onChange}>
              Повторить
            </Button>
          </div>
        ) : result?.meta.page !== page ? (
          <p>Загружаем расходы…</p>
        ) : (
          <>
            {!result.data.length && (
              <p className="text-muted-foreground">За этот период расходов нет.</p>
            )}
            {result.data.map((row) => (
              <div
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-2 border-t py-2"
              >
                <div className="min-w-0 wrap-anywhere">
                  <p className={row.voidedAt ? 'line-through' : 'font-medium'}>
                    {row.category} · {formatPriceKgs(row.amount)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {row.spentOn.split('-').reverse().join('.')}
                    {row.voidedAt && ' · Аннулировано — ' + row.voidReason}
                  </p>
                </div>
                {!row.voidedAt && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setError('');
                      setDialog(row);
                    }}
                  >
                    Аннулировать
                  </Button>
                )}
              </div>
            ))}
            {(page > 1 || result.meta.hasMore) && (
              <div className="flex gap-2">
                <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>
                  Назад
                </Button>
                <Button
                  variant="outline"
                  disabled={!result.meta.hasMore}
                  onClick={() => setPage(page + 1)}
                >
                  Далее
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
      <Dialog
        open={!!dialog}
        onOpenChange={(open) => {
          if (!open && !busy) setDialog(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialog === 'create' ? 'Новый расход' : 'Аннулировать расход?'}
            </DialogTitle>
            <DialogDescription>
              {dialog === 'create'
                ? 'Укажите фактическую сумму в сомах и местную дату расхода.'
                : dialog &&
                  dialog.category +
                    ' · ' +
                    formatPriceKgs(dialog.amount) +
                    '. Запись сохранится в истории.'}
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={submit}>
            {dialog === 'create' ? (
              <>
                <label className="block">
                  Статья расхода
                  <Input required name="category" maxLength={80} placeholder="Например, аренда" />
                </label>
                <label className="block">
                  Сумма расхода
                  <Input
                    required
                    name="amount"
                    inputMode="decimal"
                    pattern="[0-9]{1,8}([.,][0-9]{1,2})?"
                    placeholder="0,00"
                  />
                </label>
                <label className="block">
                  Дата расхода
                  <Input required type="date" name="spentOn" defaultValue={today} max={today} />
                </label>
              </>
            ) : (
              <label className="block">
                Причина аннулирования
                <Input name="reason" minLength={3} maxLength={300} required />
              </label>
            )}
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}
            <Button disabled={busy} type="submit">
              {dialog === 'create' ? 'Сохранить расход' : 'Подтвердить аннулирование'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
