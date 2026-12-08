import { createClient } from "@/lib/supabase/server"
import { NextResponse, type NextRequest } from "next/server"

const RECOVERY_PATH = "/auth/reset-password"

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get("code")
  const requestedNext = searchParams.get("next") ?? "/select-tenant"
  const next =
    requestedNext.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/select-tenant"

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const response = NextResponse.redirect(new URL(next, origin))
      if (next === RECOVERY_PATH) {
        response.cookies.set("sc_password_recovery", "1", {
          httpOnly: true,
          secure: true,
          sameSite: "none",
          path: RECOVERY_PATH,
          maxAge: 15 * 60,
        })
      }
      return response
    }
  }

  return NextResponse.redirect(new URL("/auth/error", origin))
}
