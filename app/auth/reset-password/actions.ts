"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export interface ResetPasswordState {
  error?: string
}

export async function updatePassword(
  _previousState: ResetPasswordState | null,
  formData: FormData,
): Promise<ResetPasswordState> {
  const password = String(formData.get("password") ?? "")
  const confirmPassword = String(formData.get("confirmPassword") ?? "")

  if (password.length < 8 || password.length > 128) {
    return { error: "La contraseña debe tener entre 8 y 128 caracteres." }
  }
  if (password !== confirmPassword) {
    return { error: "Las contraseñas no coinciden." }
  }

  const cookieStore = await cookies()
  const recoveryCookie = cookieStore.get("sc_password_recovery")
  if (recoveryCookie?.value !== "1") {
    return { error: "El enlace de recuperación venció o no es válido. Solicitá uno nuevo." }
  }

  const supabase = await createClient()
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (!user || userError) {
    return { error: "El enlace de recuperación venció o no es válido. Solicitá uno nuevo." }
  }

  const { error } = await supabase.auth.updateUser({ password })
  if (error) {
    return { error: "No pudimos actualizar la contraseña. Solicitá un nuevo enlace e intentá otra vez." }
  }

  cookieStore.set("sc_password_recovery", "", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/auth/reset-password",
    maxAge: 0,
  })

  redirect("/auth/login?passwordUpdated=1")
}
