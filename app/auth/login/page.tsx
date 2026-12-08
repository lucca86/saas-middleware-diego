import Link from "next/link"
import { redirect } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { createClient } from "@/lib/supabase/server"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; passwordUpdated?: string }>
}) {
  const { next, passwordUpdated } = await searchParams

  // If the user is already authenticated, skip the form. Otherwise it
  // looks like "nothing happens" because the dispatcher silently bounces
  // them away once the form submits with the same session.
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (user) {
    const target = next && next.startsWith("/") && !next.startsWith("//") ? next : "/select-tenant"
    redirect(target)
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          Iniciar sesión
        </h1>
        <p className="mt-2 font-sans text-sm text-muted-foreground">
          Accedé a tu panel de control de SignalCore
        </p>
      </div>

      <div className="rounded-lg border border-border/60 bg-card p-6 shadow-signal">
        {passwordUpdated === "1" ? (
          <p role="status" className="mb-5 rounded-md border border-success/30 bg-success/10 px-3 py-2 text-sm text-success">
            Tu contraseña se actualizó. Ya podés iniciar sesión.
          </p>
        ) : null}
        <LoginForm next={next} />
      </div>

      <p className="mt-6 text-center font-sans text-sm text-muted-foreground">
        {"¿No tenés cuenta todavía? "}
        <Link href="/auth/sign-up" className="font-semibold text-primary hover:underline">
          Crear una
        </Link>
      </p>
    </div>
  )
}
