"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { useAuth } from "@/firebase"
import { createUserDocument } from "@/lib/auth"

const userRegisterSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres."),
  email: z.string().email("Por favor, insira um e-mail válido."),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
});

type UserRegisterFormData = z.infer<typeof userRegisterSchema>

export function UserRegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<UserRegisterFormData>({
    resolver: zodResolver(userRegisterSchema),
  });
  const [isLoading, setIsLoading] = React.useState<boolean>(false)
  const router = useRouter();
  const auth = useAuth();

  async function onSubmit(data: UserRegisterFormData) {
    setIsLoading(true);

    try {
        if (!auth) {
            throw new Error("Firebase Auth not initialized");
        }
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      await createUserDocument(user, data.name);
      
      toast({
        title: "Conta criada!",
        description: "Você foi registrado com sucesso.",
      });
      router.push("/");
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Uh oh! Algo deu errado.",
            description: error.message || "Não foi possível criar a conta.",
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4">
          <div className="grid gap-1">
            <Label htmlFor="name">
              Nome
            </Label>
            <Input
              id="name"
              placeholder="Seu Nome Completo"
              type="text"
              autoCapitalize="words"
              autoComplete="name"
              autoCorrect="off"
              disabled={isLoading}
              {...register("name")}
            />
            {errors?.name && (
              <p className="px-1 text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="grid gap-1">
            <Label htmlFor="email">
              Email
            </Label>
            <Input
              id="email"
              placeholder="nome@exemplo.com"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              {...register("email")}
            />
            {errors?.email && (
              <p className="px-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="grid gap-1">
            <Label htmlFor="password">
              Senha
            </Label>
            <Input
              id="password"
              placeholder="Sua senha"
              type="password"
              disabled={isLoading}
              {...register("password")}
            />
            {errors?.password && (
              <p className="px-1 text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>
          <button className={cn(buttonVariants())} disabled={isLoading}>
            {isLoading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Criar Conta
          </button>
        </div>
      </form>
    </div>
  )
}
