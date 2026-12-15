'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { PublicMasterDto, PublicServiceDto } from '@/types/api';
import type { PublicLang } from '@/lib/i18n/public-dict';
export function MasterProfile({
  master,
  services,
  lang,
  onSelect,
}: {
  master: PublicMasterDto;
  services: PublicServiceDto[];
  lang: PublicLang;
  onSelect: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ky = lang === 'ky';
  const media = master.portfolio ?? [];
  return (
    <>
      <Button variant="ghost" className="w-full" onClick={() => setOpen(true)}>
        {ky
          ? 'Чебер жана иштери'
          : lang === 'en'
            ? 'About the specialist'
            : 'О мастере и его работах'}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="space-y-5">
          <DialogHeader>
            <DialogTitle>{master.name}</DialogTitle>
          </DialogHeader>
          {master.specialties && <p className="font-medium text-primary">{master.specialties}</p>}
          {master.experienceYears !== null && master.experienceYears !== undefined && (
            <p className="text-sm text-muted-foreground">
              {ky
                ? 'Иш тажрыйбасы (жыл)'
                : lang === 'en'
                  ? 'Years of experience'
                  : 'Опыт работы (лет)'}
              : {master.experienceYears}
            </p>
          )}
          {master.biography && (
            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
              {master.biography}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {services
              .filter((s) => master.serviceIds.includes(s.id))
              .map((s) => {
                const offer = master.serviceOverrides?.find((o) => o.serviceId === s.id) ?? s;
                return (
                  <span key={s.id} className="rounded-full bg-muted px-3 py-2 text-xs">
                    {s.name} · {offer.price} {lang === 'en' ? 'KGS' : 'сом'} · {offer.durationMin}{' '}
                    {ky ? 'мүн' : lang === 'en' ? 'min' : 'мин'}
                  </span>
                );
              })}
          </div>
          <p className="text-sm text-muted-foreground">
            {ky
              ? 'Бош убакытты кийинки кадамда көрүңүз.'
              : lang === 'en'
                ? 'Available times are shown in the next step.'
                : 'Свободное время показано на следующем шаге.'}
          </p>
          {!media.length && (
            <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
              {ky
                ? 'Портфолио азырынча кошула элек'
                : lang === 'en'
                  ? 'No portfolio yet'
                  : 'Мастер пока не добавил портфолио'}
            </p>
          )}
          <div className="space-y-4">
            {[...media]
              .sort((a, b) => Number(b.isCover) - Number(a.isCover))
              .map((item) => (
                <figure key={item.id}>
                  {item.kind === 'VIDEO' ? (
                    <video
                      controls
                      preload="none"
                      poster={item.posterUrl}
                      src={item.url}
                      className="max-h-80 w-full rounded-xl bg-muted"
                    />
                  ) : (
                    <Image
                      unoptimized
                      src={item.url}
                      alt={item.caption || master.name}
                      width={640}
                      height={480}
                      className="max-h-80 w-full rounded-xl bg-muted object-contain"
                      loading="lazy"
                    />
                  )}
                  {item.caption && (
                    <figcaption className="mt-2 break-words text-sm text-muted-foreground">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
          </div>
          <div className="sticky bottom-0 flex flex-wrap gap-2 border-t bg-card pt-4">
            <Button
              onClick={() => {
                setOpen(false);
                onSelect();
              }}
            >
              {ky
                ? 'Бул чеберди тандоо'
                : lang === 'en'
                  ? 'Select specialist'
                  : 'Выбрать этого мастера'}
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {ky ? 'Жабуу' : lang === 'en' ? 'Close' : 'Закрыть'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
