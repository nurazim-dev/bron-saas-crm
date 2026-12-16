'use client';
import { useState } from 'react';
import { BrandLogo } from '@/components/layout/brand-logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogTitle, DialogContent, DialogFooter } from '@/components/ui/dialog';
import { ListState, SearchField, Select, Pagination } from '@/components/ui/list-controls';
import { useTheme } from 'next-themes';

export function Showcase() {
  const { resolvedTheme, setTheme } = useTheme();
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  return (
    <main className="mx-auto grid max-w-4xl gap-6 p-5">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <BrandLogo />
        <Button
          variant="outline"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          Сменить тему
        </Button>
      </header>
      <h1 className="text-2xl font-semibold">Компоненты кабинета</h1>
      <Card>
        <CardHeader>
          <CardTitle>Запись</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <label>
            Дата
            <Input type="date" />
          </label>
          <label>
            Время
            <Input type="time" />
          </label>
          <label className="grid">
            Мастер
            <Select>
              <option>Любой</option>
              <option>Айдана</option>
            </Select>
          </label>
          <Button onClick={() => setOpen(true)}>Открыть диалог</Button>
          <Button disabled>Недоступно</Button>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">Принята</Badge>
            <Badge variant="warning">Ожидает</Badge>
            <Badge variant="info">В работе</Badge>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="grid gap-3">
          <SearchField
            label="Поиск клиентов"
            placeholder="Поиск клиентов"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query ? (
            <ListState
              title="Ничего не найдено"
              action={<Button onClick={() => setQuery('')}>Очистить</Button>}
            />
          ) : (
            <>
              <table className="w-full text-left">
                <thead>
                  <tr>
                    <th>Клиент</th>
                    <th>Цена</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{page === 1 ? 'Айжан' : 'Данияр'}</td>
                    <td>{page === 1 ? '850' : '1 200'} сом</td>
                  </tr>
                </tbody>
              </table>
              <Pagination page={page} total={2} onChange={setPage} />
            </>
          )}
          <Skeleton className="h-8" />
          <ListState
            error
            title="Не удалось обновить расписание"
            description="Проверьте подключение к интернету."
          />
        </CardContent>
      </Card>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Закрыть пример?</DialogTitle>
          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Закрыть</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
