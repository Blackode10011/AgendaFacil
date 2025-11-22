
"use client";

import { SiteHeader } from '@/components/site-header';
import { VisitCalendar } from '@/components/visit-calendar';
import { HistoricalSchedule } from '@/components/historical-schedule';
import { VisitFeed } from '@/components/visit-feed';
import { useEffect, useState } from 'react';

export default function Home() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container relative py-12 md:py-16 lg:py-20 space-y-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
              Bem-vindo ao VisitView
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed mt-4">
              Agende e gerencie suas visitas de forma fácil e profissional.
            </p>
          </div>

          <VisitCalendar />
          <HistoricalSchedule />
          <VisitFeed />
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {year} VisitView. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
