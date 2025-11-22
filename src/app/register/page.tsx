import { UserRegisterForm } from "@/components/auth/user-register-form";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 md:py-16 lg:py-20">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">Criar Conta</CardTitle>
                    <CardDescription>Crie uma nova conta para agendar sua visita.</CardDescription>
                </CardHeader>
                <CardContent>
                    <UserRegisterForm />
                    <p className="px-8 text-center text-sm text-muted-foreground mt-4">
                        <Link
                            href="/login"
                            className="underline underline-offset-4 hover:text-primary"
                        >
                            Já tem uma conta? Faça login
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
