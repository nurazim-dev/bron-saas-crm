'use client';

import { Check, Megaphone, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPublicPlatform } from '@/lib/api/billing.api';
import { formatPriceKgs } from '@/lib/i18n/ru';
import type { PublicPlatformDto } from '@/types/api';

export function LandingAnnouncementBanner() {
  const [platform, setPlatform] = useState<PublicPlatformDto | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getPublicPlatform()
      .then((data) => {
        if (!cancelled) setPlatform(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  if (!platform?.announcement.enabled || !platform.announcement.text) {
    return null;
  }

  return (
    <div className="border-b bg-primary/10 px-4 py-2 text-center text-xs font-medium text-foreground sm:text-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
        <Megaphone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{platform.announcement.text}</span>
      </div>
    </div>
  );
}

export function LandingPricingSection() {
  const [platform, setPlatform] = useState<PublicPlatformDto | null>(null);

  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    void getPublicPlatform()
      .then((data) => {
        if (!cancelled) setPlatform(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  if (!platform || platform.plans.length === 0) {
    return (
      <section id="pricing" className="mx-auto max-w-6xl space-y-3 px-4 py-12">
        <h2 className="text-2xl font-bold">Тарифы</h2>
        <p role="status">
          {failed
            ? 'Не удалось загрузить тарифы.'
            : platform
              ? 'Публичных тарифов пока нет.'
              : 'Загружаем тарифы…'}
        </p>
        {failed && (
          <Button
            variant="outline"
            onClick={() => {
              setFailed(false);
              setAttempt((n) => n + 1);
            }}
          >
            Повторить
          </Button>
        )}
      </section>
    );
  }

  return (
    <section id="pricing" className="border-t py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Прозрачные тарифы</h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Пробный период при регистрации — {platform.trialDays} дн. Выбрать платный тариф можно
            позже в кабинете.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {platform.plans.map((plan) => (
            <Card
              key={plan.id}
              className="flex min-w-0 flex-col justify-between wrap-anywhere border-border/80 shadow-xs"
            >
              <CardHeader className="min-w-0 grid-cols-1">
                <CardTitle className="min-w-0 wrap-anywhere text-xl font-bold">
                  {plan.name}
                </CardTitle>
                {plan.description && (
                  <p className="min-w-0 wrap-anywhere text-xs text-muted-foreground">
                    {plan.description}
                  </p>
                )}
                <p className="mt-2 text-3xl font-extrabold">
                  {Number(plan.priceMonthly) === 0 ? (
                    'Бесплатно'
                  ) : (
                    <>
                      {formatPriceKgs(plan.priceMonthly)}
                      <span className="text-sm font-normal text-muted-foreground"> / мес</span>
                    </>
                  )}
                </p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    До {plan.maxStaff} сотрудников
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    {plan.maxServices != null ? `До ${plan.maxServices} услуг` : 'Безлимит услуг'}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    {plan.maxAppointmentsPerMonth != null
                      ? `До ${plan.maxAppointmentsPerMonth} записей/мес`
                      : 'Безлимит записей'}
                  </li>
                  <li className="flex items-center gap-2">
                    {plan.featureAnalytics ? (
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                    )}
                    Аналитика и CSV-экспорт
                  </li>
                  <li className="flex items-center gap-2">
                    {plan.featureCrmAdvanced === true ? (
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                    )}
                    Теги, объединение и импорт CRM
                  </li>
                  <li className="flex items-center gap-2">
                    {plan.featureManualPayments === true ? (
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                    )}
                    Журнал оплат и чеки
                  </li>
                  <li className="flex items-center gap-2">
                    {plan.featureAutoReminders ? (
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                    )}
                    Авто-напоминания клиентам
                  </li>
                  <li className="flex items-center gap-2">
                    {plan.featurePrepayment ? (
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                    )}
                    Предоплата при записи
                  </li>
                  <li className="flex items-center gap-2">
                    {plan.featureMultiCompany === true ? (
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />
                    )}
                    Несколько компаний
                  </li>
                </ul>

                {platform.registrationOpen ? (
                  <Button asChild className="min-h-11 w-full">
                    <Link href={`/register?plan=${encodeURIComponent(plan.id)}`}>
                      Попробовать бесплатно
                    </Link>
                  </Button>
                ) : (
                  <p className="text-sm text-muted-foreground">Регистрация временно закрыта</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
