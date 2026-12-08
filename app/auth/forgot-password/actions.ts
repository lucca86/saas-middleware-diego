"use server"

import { createClient } from "@/lib/supabase/server"
import { getRequestBaseUrl } from "@/lib/url"

export interface ForgotPasswordState {
  submitted: boolean
}

export async function requestPasswordReset(
  _previousState: ForgotPasswordState | null,
  formData: FormData,
): Promise<ForgotPasswordState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { submitted: false }
  }

  const callbackBase =
    process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
    `${await getRequestBaseUrl()}/auth/callback`
  const redirectUrl = new URL(callbackBase)
  redirectUrl.searchParams.set("next", "/auth/reset-password")

  const supabase = await createClient()
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: redirectUrl.toString(),
  })

  if (error) {
    console.error("[auth/password-reset] Request failed", error.message)
  }

  // Keep the response identical for existing and unknown addresses.
  return { submitted: true }
}
