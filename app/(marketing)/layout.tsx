//import components
import NavigationBar from "@/components/landing/NavBar";
import LandingEffects from "@/components/landing/LandingEffects";
import CtaButtons from "@/components/landing/CtaButtons";
//import suspense
import { Suspense } from "react";
//import loading skeleton
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

export default function LandingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen w-full flex-col [--landing-accent-fill:#0f766e] [--landing-on-accent:#ffffff] [--landing-accent-bright:#14b8a6] [--landing-accent-warm:#b78a45] dark:[--landing-on-accent:#f0fdfa] dark:[--landing-accent-bright:#2dd4bf] dark:[--landing-accent-warm:#e2bd78]">
      <NavigationBar
        cta={
          <Suspense fallback={<Loading/>}>
            <CtaButtons />
          </Suspense>
        }
      />
      <main className="flex-1">
        <LandingEffects>{children}</LandingEffects>
      </main>
    </div>
  );
}

const Loading=()=>{
  return(
    <SkeletonTheme baseColor="var(--skeleton-base)" highlightColor="var(--skeleton-highlight)">
      <div className="flex lg:flex-row flex-col gap-3 items-center" aria-hidden="true">
        <Skeleton width={120} height={44} borderRadius={12}/>
        <Skeleton width={120} height={44} borderRadius={12}/>
      </div>
    </SkeletonTheme>
  )
}