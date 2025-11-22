import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Clock, Users } from "lucide-react";
import { appointments } from "@/lib/mock-data";

export function AdminDashboard() {
    const counts = appointments.reduce((acc, app) => {
        if (app.status === 'Autorizado') acc.authorized++;
        else if (app.status === 'Cancelado') acc.canceled++;
        else if (app.status === 'Pendente') acc.pending++;
        return acc;
    }, { authorized: 0, canceled: 0, pending: 0 });

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total de Agendamentos</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{appointments.length}</div>
                    <p className="text-xs text-muted-foreground">no período</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Autorizados</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{counts.authorized}</div>
                     <p className="text-xs text-muted-foreground">visitas confirmadas</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
                    <Clock className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{counts.pending}</div>
                     <p className="text-xs text-muted-foreground">aguardando aprovação</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Cancelados</CardTitle>
                    <XCircle className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{counts.canceled}</div>
                     <p className="text-xs text-muted-foreground">visitas canceladas</p>
                </CardContent>
            </Card>
        </div>
    );
}
