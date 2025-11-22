import { AdminRegisterForm } from "@/components/auth/admin-register-form";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminRegisterPage() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 md:py-16 lg:py-20">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">Registro de Administrador</CardTitle>
                    <CardDescription>Crie uma nova conta de administrador.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AdminRegisterForm />
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
