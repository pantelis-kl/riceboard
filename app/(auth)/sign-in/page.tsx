//import components
import Logo from "@/components/ui/Logo";
import SignInForms from "@/components/auth/SignInForms";
//import link
import Link from "next/link";
//import icons
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
//import loading skeleton
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

async function SignInGate({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;

  return (
    <SignInForms
      urlError={error}
      requiresDashboardSignIn={next === "/dashboard"}
    />
  );
}

export default function SignIn({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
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
        <SignInGate searchParams={searchParams} />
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
        <div className="w-40 text-2xl sm:text-3xl">
          <Skeleton borderRadius={8} />
        </div>
        <div className="flex flex-col gap-4 w-full text-left">
          <div className="flex flex-col gap-1.5 w-full">
            <div className="w-15 text-xs">
              <Skeleton />
            </div>
            <Skeleton height={42} borderRadius={12} />
          </div>
          <div className="flex flex-col gap-1.5 w-full">
            <div className="w-24 text-xs">
              <Skeleton />
            </div>
            <Skeleton height={42} borderRadius={12} />
            <div className="text-xs w-30 self-end">
              <Skeleton />
            </div>
          </div>
          <div className="mt-2 w-full">
            <Skeleton height={42} borderRadius={12} />
          </div>
        </div>
        <div className="text-xs w-40">
          <Skeleton />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 w-full">
          <div className="h-px flex-1 bg-(--border-color)" />
          <span className="text-[11px] font-medium uppercase tracking-wider text-(--text-secondary)">
            or
          </span>
          <div className="h-px flex-1 bg-(--border-color)" />
        </div>
        <Skeleton height={40} borderRadius={12} />
        <Skeleton height={40} borderRadius={12} />
      </div>
    </SkeletonTheme>
  );
};
