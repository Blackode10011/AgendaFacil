"use client"

import { useState } from 'react';
import { appointments } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function AppointmentsTable() {
    const { toast } = useToast();
    const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);

    const handleConfirmPresence = () => {
        toast({
            title: "Presença Confirmada!",
            description: `A presença para o agendamento ${selectedAppointmentId} foi registrada com sucesso.`,
        });
        setSelectedAppointmentId(null);
    };

    const getStatusBadge = (status: 'Pendente' | 'Autorizado' | 'Cancelado') => {
        switch (status) {
            case 'Autorizado':
                return "bg-green-100 text-green-800 border-green-200 hover:bg-green-200";
            case 'Pendente':
                return "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200";
            case 'Cancelado':
                return "bg-red-100 text-red-800 border-red-200 hover:bg-red-200";
            default:
                return "bg-secondary";
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Todos os Agendamentos</CardTitle>
                <CardDescription>Visualize e gerencie as solicitações de visita.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Visitante</TableHead>
                                <TableHead>Escola</TableHead>
                                <TableHead>Data</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Ações</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {appointments.map((appointment) => (
                                <TableRow key={appointment.id}>
                                    <TableCell className="font-medium">{appointment.visitor}</TableCell>
                                    <TableCell>{appointment.school}</TableCell>
                                    <TableCell>{new Date(appointment.date+'T00:00:00').toLocaleDateString('pt-BR')} às {appointment.time}</TableCell>
                                    <TableCell><Badge variant="outline" className={cn("font-semibold", getStatusBadge(appointment.status))}>{appointment.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <Dialog>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Abrir menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    {appointment.status === 'Autorizado' && (
                                                         <DialogTrigger asChild onSelect={() => setSelectedAppointmentId(appointment.id)}>
                                                            <DropdownMenuItem>Confirmar Presença</DropdownMenuItem>
                                                        </DialogTrigger>
                                                    )}
                                                    <DropdownMenuItem>Autorizar</DropdownMenuItem>
                                                    <DropdownMenuItem>Cancelar</DropdownMenuItem>
                                                    <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>

                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Confirmar Presença</DialogTitle>
                                                    <DialogDescription>
                                                        Insira o ID gerado para o agendamento <span className="font-bold font-code">{selectedAppointmentId}</span> para confirmar a presença do visitante.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <div className="grid gap-4 py-4">
                                                    <div className="grid grid-cols-4 items-center gap-4">
                                                        <Label htmlFor="visit-id" className="text-right">
                                                            ID da Visita
                                                        </Label>
                                                        <Input id="visit-id" className="col-span-3 font-code" placeholder="Ex: VST-123XYZ" />
                                                    </div>
                                                </div>
                                                <DialogFooter>
                                                    <Button type="submit" onClick={handleConfirmPresence}>Confirmar</Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
