//import components
import SignUpForms from "@/components/auth/SignUpForms";
import Logo from "@/components/ui/Logo";
//import icons
import { ArrowLeft } from "lucide-react";
//import link
import Link from "next/link";
//import suspense
import { Suspense } from "react";

async function SignUpPort({searchParams}:{searchParams:Promise<{error?:string}>}){
    const {error}=await searchParams;

    return(
      <SignUpForms confirmError={error}/>
    )
}

export default function SignUp({searchParams}:{searchParams:Promise<{error?:string}>}) {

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
      <Suspense fallback={<Loading />}>
        <SignUpPort searchParams={searchParams}/>
      </Suspense>
    </div>
  );
}

const Loading=()=>{
  return(
    <div></div>
  )
}