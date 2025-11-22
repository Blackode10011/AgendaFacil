import { UserAuthForm } from "@/components/auth/user-auth-form";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 md:py-16 lg:py-20">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">Acessar Conta</CardTitle>
                    <CardDescription>Entre com seu e-mail e senha.</CardDescription>
                </CardHeader>
                <CardContent>
                    <UserAuthForm />
                    <p className="px-8 text-center text-sm text-muted-foreground mt-4">
                        <Link
                            href="/register"
                            className="underline underline-offset-4 hover:text-primary"
                        >
                            Não tem uma conta? Registre-se
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
