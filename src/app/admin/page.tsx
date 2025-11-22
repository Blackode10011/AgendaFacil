import { SiteHeader } from "@/components/site-header";
import { AdminDashboard } from "@/components/admin/dashboard";
import { AppointmentsTable } from "@/components/admin/appointments-table";
import { UserManagement } from "@/components/admin/user-management";

export default function AdminPage() {
    return (
        <div className="relative flex min-h-dvh flex-col bg-background">
            <SiteHeader />
            <main className="flex-1">
                <div className="container py-12 md:py-16 lg:py-20 space-y-12">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl font-headline">
                            Painel do Administrador
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Gerencie e monitore todos os agendamentos de visitas e usuários.
                        </p>
                    </div>
                    <AdminDashboard />
                    <AppointmentsTable />
                    <UserManagement />
                </div>
            </main>
            <footer className="py-6 md:px-8 md:py-0 border-t">
                <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                    <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
                        © {new Date().getFullYear()} VisitView Admin.
                    </p>
                </div>
            </footer>
        </div>
    );
}
