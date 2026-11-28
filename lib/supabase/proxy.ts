import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED = ["/dashboard", "/reset-password"];
const AUTH_PAGES = ["/sign-in", "/sign-up", "/forgot-password", "/confirm-email"];

function matches(pathname: string, routes: string[]) {
  return routes.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function redirectWithCookies(url: URL, from: NextResponse) {
  const res = NextResponse.redirect(url);
  from.cookies.getAll().forEach((cookie) => res.cookies.set(cookie));
  return res;
}

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;
  const isAuthenticated = Boolean(user && user.is_anonymous !== true);

  const { pathname } = request.nextUrl;

  if (matches(pathname, PROTECTED) && !isAuthenticated) {
    const url = request.nextUrl.clone();
    url.search = "";

    if (matches(pathname, ["/reset-password"])) {
      url.pathname = "/forgot-password";
      url.searchParams.set("error", "expired");
    } else {
      url.pathname = "/sign-in";
      url.searchParams.set("next", pathname);
    }

    return redirectWithCookies(url, response);
  }

  if (
    matches(pathname, AUTH_PAGES) &&
    isAuthenticated &&
    !request.nextUrl.searchParams.has("error")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return redirectWithCookies(url, response);
  }

  return response;
}