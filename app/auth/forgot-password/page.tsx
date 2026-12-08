import Link from "next/link"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export const metadata = { title: "Recuperar contraseña" }

export default function ForgotPasswordPage() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          Recuperar contraseña
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Te enviaremos un enlace seguro para crear una contraseña nueva.
        </p>
      </div>
      <div className="rounded-lg border border-border/60 bg-card p-6 shadow-signal">
        <ForgotPasswordForm />
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link href="/auth/login" className="font-semibold text-primary hover:underline">
          Volver a iniciar sesión
        </Link>
      </p>
    </div>
  )
}
