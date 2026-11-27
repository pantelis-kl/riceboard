//import components
import FeaturesSection from "@/components/landing/FeaturesSection";
import GetStartedSection from "@/components/landing/GetStartedSection";
import Hero from "@/components/landing/Hero";
import PrioritizeSection from "@/components/landing/VoteSection";
import PrimaryCta, { DemoLink } from "@/components/ui/PrimaryCta";
//import suspense
import { Suspense } from "react";
//import loading skeleton
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(180deg,var(--bg-primary)_0%,var(--bg-primary)_20%,color-mix(in_srgb,var(--accent-primary)_3%,var(--bg-primary))_36%,var(--bg-primary)_50%,color-mix(in_srgb,var(--accent-primary)_5%,var(--bg-primary))_63%,var(--bg-primary)_76%,color-mix(in_srgb,var(--accent-primary)_3%,var(--bg-primary))_88%,var(--bg-primary)_100%)]">
      <Hero
        primaryCta={
          <Suspense fallback={<Loading />}>
            <PrimaryCta className="mt-4" />
          </Suspense>
        }
      />
      <PrioritizeSection />
      <FeaturesSection />
      <GetStartedSection
        primaryCta={
          <Suspense fallback={<Loading />}>
            <PrimaryCta className="justify-center" />
          </Suspense>
        }
      />
    </div>
  );
}

const Loading = () => {
  return (
    <SkeletonTheme
      baseColor="var(--skeleton-base)"
      highlightColor="var(--skeleton-highlight)"
    >
      <div className={`flex items-center gap-3`}>
        <div className="w-full sm:w-[195px]">
          <Skeleton height={52} borderRadius={12} />
        </div>
        <DemoLink />
      </div>
    </SkeletonTheme>
  );
};
