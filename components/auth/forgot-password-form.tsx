"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Loader2, MailCheck } from "lucide-react"
import { requestPasswordReset } from "@/app/auth/forgot-password/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? "Enviando..." : "Enviar enlace"}
    </Button>
  )
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState(requestPasswordReset, null)

  if (state?.submitted) {
    return (
      <div className="flex flex-col items-center gap-3 text-center" role="status">
        <MailCheck className="h-8 w-8 text-primary" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-muted-foreground">
          Si existe una cuenta con ese email, recibirá un enlace para cambiar la contraseña.
          Revisá también la carpeta de correo no deseado.
        </p>
      </div>
    )
  }

  return (
    <form action={action} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email de tu cuenta</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="tu@empresa.com"
          required
        />
      </div>
      <SubmitButton />
    </form>
  )
}
