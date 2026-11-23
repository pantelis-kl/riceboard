//import components
import Logo from "@/components/ui/Logo";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
//import icons
import { ArrowLeft } from "lucide-react";
//import link
import Link from "next/link";
//import meta data
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Forgot password | Riceboard",
  robots: {
    index: false,
    follow: false,
  },
};

async function ForgotPasswordGate({searchParams}:{searchParams:Promise<{ error?: string }>;}){
   const {error}=await searchParams;

   return(
    <ForgotPasswordForm urlError={error}/>
   )
}

export default function ForgotPasswordPage({searchParams}:{searchParams:Promise<{ error?: string }>;}) {

  return (
    <div className="w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col gap-3">
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-1.5 text-xs text-(--text-secondary) hover:text-(--text-primary) transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to sign in</span>
        </Link>
        <Logo />
      </div>
      <Suspense fallback={<Loading/>}>
         <ForgotPasswordGate searchParams={searchParams}/>
      </Suspense>
    </div>
  );
}

const Loading=()=>{
  return(
    <div>
    </div>
  )
}