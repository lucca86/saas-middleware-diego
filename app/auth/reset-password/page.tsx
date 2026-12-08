import Link from "next/link"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"

export const metadata = { title: "Crear contraseña nueva" }

export default function ResetPasswordPage() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          Crear contraseña nueva
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Elegí una contraseña de al menos 8 caracteres.
        </p>
      </div>
      <div className="rounded-lg border border-border/60 bg-card p-6 shadow-signal">
        <ResetPasswordForm />
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link href="/auth/forgot-password" className="font-semibold text-primary hover:underline">
          Solicitar otro enlace
        </Link>
      </p>
    </div>
  )
}
