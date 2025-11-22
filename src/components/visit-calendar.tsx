"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { eventDays } from "@/lib/mock-data";

export function VisitCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const bookedStyle = {
    border: '2px solid hsl(var(--primary))',
    backgroundColor: 'hsl(var(--primary) / 0.1)',
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Calendário de Visitas</CardTitle>
        <CardDescription>Veja os dias com agendamentos e planeje sua visita.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-[1fr_350px]">
            <div className="flex justify-center p-4 border rounded-lg bg-background">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="p-0"
                    modifiers={{
                        booked: eventDays,
                    }}
                    modifiersStyles={{
                        booked: bookedStyle,
                    }}
                />
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <Button variant="default" className="w-full sm:w-auto">Mês</Button>
                    <Button variant="ghost" className="w-full sm:w-auto">Semana</Button>
                    <Button variant="ghost" className="w-full sm:w-auto">Dia</Button>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Pesquisar agendamento..." className="pl-10" />
                </div>
                <div className="border p-4 rounded-lg space-y-2">
                  <h4 className="font-semibold">Legenda:</h4>
                   <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full" style={bookedStyle}></div>
                        <span className="text-sm text-muted-foreground">Dia com Agendamento</span>
                    </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">Agendar uma Visita</Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
