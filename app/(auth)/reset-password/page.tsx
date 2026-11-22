//import components
import Logo from "@/components/ui/Logo";
//import create client from server
import { createClient } from "@/lib/supabase/server";
//import icons
import { ArrowLeft } from "lucide-react";
//import link
import Link from "next/link";
//import redirect
import { redirect } from "next/navigation";
//import suspense
import { Suspense } from "react";

async function ResetPasswordGate() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user || error) {
    redirect("/sign-in");
  }

  return(
    <h1>hhfhj</h1>
  )
}

export default function ResetPasswordPage(){

    return(
        <div className="w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-sm">
             <div className="flex flex-col gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-(--text-secondary) hover:text-(--text-primary) transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to home</span>
        </Link>
        <Logo />
      </div>
            <Suspense fallback={<p>loading...</p>}>
              <ResetPasswordGate/>
            </Suspense>
        </div>
    )
}

const Loading=()=>{

}