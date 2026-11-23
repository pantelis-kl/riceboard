//import components
import Logo from "@/components/ui/Logo";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
//import icons
import { ArrowLeft } from "lucide-react";
//import link
import Link from "next/link";
//import meta data
import type { Metadata } from "next";
//import suspense
import { Suspense } from "react";
//import loading skeleton
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
{
}

export const metadata: Metadata = {
  title: "Forgot password | Riceboard",
  robots: {
    index: false,
    follow: false,
  },
};

async function ForgotPasswordGate({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await new Promise((r) => setTimeout(r, 2000));
  const { error } = await searchParams;

  return <ForgotPasswordForm urlError={error} />;
}

export default function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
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
      <Suspense fallback={<Loading />}>
        <ForgotPasswordGate searchParams={searchParams} />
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
      <div className="flex flex-col items-center gap-6 w-full">
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="w-56 text-2xl sm:text-3xl">
            <Skeleton borderRadius={8} />
          </div>
          <div className="w-65 sm:w-85 text-xs sm:text-sm">
            <Skeleton />
          </div>
        </div>
        <div className="flex flex-col gap-4 w-full text-left">
          <div className="flex flex-col gap-1.5 w-full">
            <div className="w-15 text-xs">
              <Skeleton />
            </div>
            <Skeleton height={42} borderRadius={12} />
          </div>
          <div className="mt-2 w-full">
            <Skeleton height={42} borderRadius={12} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
};
