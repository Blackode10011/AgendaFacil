"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronDown, ChevronUp } from "lucide-react";
import { historicalVisits } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export function HistoricalSchedule() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <Card>
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                <CollapsibleTrigger asChild>
                    <div className="flex justify-between items-center p-6 cursor-pointer">
                        <div>
                            <CardTitle className="font-headline text-2xl">Histórico de Agendamentos</CardTitle>
                            <CardDescription>Veja o status das suas visitas anteriores.</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" className="w-9 p-0">
                            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            <span className="sr-only">Toggle</span>
                        </Button>
                    </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <CardContent>
                        <div className="border rounded-lg">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID da Visita</TableHead>
                                        <TableHead>Data</TableHead>
                                        <TableHead>Escola</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {historicalVisits.map((visit) => (
                                        <TableRow key={visit.id}>
                                            <TableCell className="font-medium font-code">{visit.id}</TableCell>
                                            <TableCell>{new Date(visit.date+'T00:00:00').toLocaleDateString('pt-BR')}</TableCell>
                                            <TableCell>{visit.school}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant={visit.status === 'Concluída' ? "default" : "secondary"} className={visit.status === 'Concluída' ? "bg-green-600" : ""}>
                                                    {visit.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </CollapsibleContent>
            </Collapsible>
        </Card>
    )
}
