//import components
import ResetPasswordForms from "@/components/auth/ResetPasswordForms";
import Logo from "@/components/ui/Logo";
//import create client from server
import { createClient } from "@/lib/supabase/server";
//import redirect
import { redirect } from "next/navigation";
//import suspense
import { Suspense } from "react";
//import meta data
import type { Metadata } from "next";
//import loading skeleton
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

export const metadata: Metadata = {
  title: "Reset password",
  robots: {
    index: false,
    follow: false,
  },
};

async function ResetPasswordGate() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user || error || user.is_anonymous) {
    redirect("/forgot-password?error=expired");
  }

  return <ResetPasswordForms />;
}

export default function ResetPasswordPage() {
  return (
    <div className="w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-sm">
      <Logo />
      <Suspense fallback={<Loading />}>
        <ResetPasswordGate />
      </Suspense>
    </div>
  );
}

const Loading = () => {
  return (
    <SkeletonTheme
      baseColor="var(--skeleton-base)"
      highlightColor="var(--skeleton-highlight)"
    >
      <div className="flex flex-col items-center gap-6 w-full" aria-busy="true">
        <div className="w-60 text-2xl sm:text-3xl">
          <Skeleton borderRadius={8} />
        </div>
        <div className="flex flex-col gap-4 w-full">
          <div className="flex flex-col gap-1.5 w-full">
            <div className="w-24 text-xs">
              <Skeleton />
            </div>
            <Skeleton height={42} borderRadius={12} />
          </div>
          <div className="flex flex-col gap-1.5 w-full">
            <div className="w-28 text-xs">
              <Skeleton />
            </div>
            <Skeleton height={42} borderRadius={12} />
          </div>
          <div className="flex flex-col gap-1.5 self-start mt-1">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="w-40 text-xs">
                <Skeleton />
              </div>
            ))}
          </div>
          <div className="mt-2 w-full">
            <Skeleton height={42} borderRadius={12} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
};
