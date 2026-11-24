
//import components
import Logo from "@/components/ui/Logo";
import SignInForms from "@/components/auth/SignInForms";
//import link
import Link from "next/link";
//import icons
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";

async function SignInGate({searchParams}:{searchParams:Promise<{error?:string}>}){

  const {error}=await searchParams

   return(
      <SignInForms oauthError={error}/>
   )
}

export default function SignIn({searchParams}:{searchParams:Promise<{error?:string}>}) {

  return (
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
      <Suspense fallback={<Loading/>}>
        <SignInGate searchParams={searchParams}/>
      </Suspense>
    </div>
  );
}

const Loading=()=>{
  return(
    <div></div>
  )
}