//import components
import ResetPasswordForms from "@/components/auth/ResetPasswordForms";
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
//import meta data
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset password",
  robots: {
    index: false,
    follow: false,
  },
};

async function ResetPasswordGate() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user || error || user.is_anonymous) {
    redirect("/forgot-password?error=expired");
  }

  return(
    <ResetPasswordForms/>
  )
}

export default function ResetPasswordPage(){

    return(
        <div className="w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-sm">
        <Logo />
            <Suspense fallback={<p>loading...</p>}>
              <ResetPasswordGate/>
            </Suspense>
        </div>
    )
}

const Loading=()=>{

}