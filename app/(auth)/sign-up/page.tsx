//import components
import SignUpForms from "@/components/auth/SignUpForms";
import Logo from "@/components/ui/Logo";
//import icons
import { ArrowLeft } from "lucide-react";
//import link
import Link from "next/link";
//import suspense
import { Suspense } from "react";
//import loading skeleton
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

async function SignUpGate({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await new Promise((r) => setTimeout(r, 2000));
  const { error } = await searchParams;

  return <SignUpForms confirmError={error} />;
}

export default function SignUp({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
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
        <SignUpGate searchParams={searchParams} />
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
            <div className="w-26 text-xs">
              <Skeleton />
            </div>
            <Skeleton height={42} borderRadius={12} />
          </div>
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
        <div className="text-xs w-40">
          <Skeleton />
        </div>
      </div>
    </SkeletonTheme>
  );
};
