import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Returns true only when both env vars look like real values. */
function isSupabaseConfigured(): boolean {
  return (
    !!supabaseUrl &&
    supabaseUrl.startsWith("https://") &&
    !!supabaseAnonKey &&
    supabaseAnonKey.length > 20
  );
}

/**
 * Refreshes the Supabase auth session on every request.
 * Gracefully skips when Supabase credentials are not yet configured.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  // Skip Supabase entirely until real credentials are set in .env.local
  if (!isSupabaseConfigured()) {
    const isAuthRoute = request.nextUrl.pathname.startsWith("/account");
    if (isAuthRoute) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      return NextResponse.redirect(loginUrl);
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl!, supabaseAnonKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
      },
    },
  });

  // Refresh session — do NOT add logic between here and supabase.auth.getUser()
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protect authenticated routes
  const isAuthRoute = request.nextUrl.pathname.startsWith("/account");
  if (isAuthRoute && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return supabaseResponse;
}
