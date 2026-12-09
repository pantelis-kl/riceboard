//import link
import Link from "next/link";
//import create client from server
import { createClient } from "@/lib/supabase/server";

export default async function PrimaryCta({ className }: { className: string }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const isAuthenticated = Boolean(claims && claims.is_anonymous !== true);

  return (
    <div className={`w-full flex flex-col md:flex-row items-center gap-3 ${className}`}>
      {isAuthenticated ? (
        <>
          <Link
            href="/dashboard"
            className="w-full md:w-fit px-6 py-3.5 rounded-xl bg-(--landing-accent-fill) text-(--landing-on-accent) font-medium text-center shadow-md hover:opacity-90 hover:shadow-lg active:scale-[0.98] transition-all"
          >
            <span>Go to Dashboard</span>
          </Link>
          <DemoLink />
        </>
      ) : (
        <>
          <Link
            href="/sign-up"
            className="w-full md:w-fit px-6 py-3.5 rounded-xl bg-(--landing-accent-fill) text-(--landing-on-accent) font-medium text-center hover:opacity-90 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            Get Started
          </Link>
          <DemoLink />
        </>
      )}
    </div>
  );
}

export const DemoLink = () => {
  return (
    <Link
      href="/demo"
      className="px-6 w-full md:w-fit py-3.5 rounded-xl border border-(--border-color) bg-(--bg-primary) text-(--text-primary) font-medium text-center hover:bg-(--border-color)/20 transition-all shadow-sm active:scale-[0.98]"
    >
      Try the demo
    </Link>
  );
};
