//import link
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function CtaButtons() {
  await new Promise(r=>setTimeout(r,2000))
  const supabase = await createClient();
  const {
    data
  } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const isAuthenticated = Boolean(claims && claims.is_anonymous !== true);

  return (
    <div className="flex lg:flex-row flex-col gap-3 items-center">
      {isAuthenticated ? (
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center gap-2 w-full lg:w-40 xl:w-60 px-5 py-3 rounded-xl bg-(--landing-accent-fill) text-(--landing-on-accent) text-[16px] lg:text-sm xl:text-[16px] font-medium shadow-md hover:opacity-90 transition-all"
        >
          <span>Go to Dashboard</span>
        </Link>
      ) : (
        <>
          <Link
            href="/sign-in"
            className="w-full lg:w-20 text-[16px] lg:text-sm xl:text-[16px] xl:w-30 py-3 rounded-xl border border-(--border-color) bg-(--bg-surface) text-center text-(--text-primary) font-medium shadow-sm hover:border-(--accent-primary)/50 hover:bg-(--border-color)/20 transition-all"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="w-full lg:w-20 text-[16px] lg:text-sm xl:text-[16px] xl:w-30 py-3 rounded-xl bg-(--landing-accent-fill) text-(--landing-on-accent) text-center font-medium shadow-md hover:opacity-90 transition-all"
          >
            Get Started
          </Link>
        </>
      )}
    </div>
  );
}
