"use client";
//import features data
import { features, FeaturesType } from "@/data/features";
import {data} from "@/data/prioritize" 
//import hooks
import { useEffect, useRef, useState } from "react";
//import components
import UploadDemo from "./UploadDemo";
import SortCards from "./SortCards";
import VoteDemo from "./VoteDemo";
import PrioritizeScatter from "./PrioritizeScatter";
import LinkDemo from "./LinkDemo";
import AiDemo from "./AiDemo";
//import from motion
import { AnimatePresence, motion } from "motion/react";

export default function FeaturesSection() {
  const [active, setActive] = useState<FeaturesType["component"]>(
    features[0].component,
  );
  const lastWheelAt = useRef(0);
  const activeIndex=features.findIndex(f=>f.component===active);
  const current = features[activeIndex] ?? features[0];
  const featureListRef = useRef<HTMLDivElement>(null);
  const [firstId,setFirstId]=useState(data[0].id);
  const components:Record<string, React.ReactNode>={
    upload:<UploadDemo/>,
    vote:<VoteDemo/>,
    ranking:<SortCards/>,
    link:<LinkDemo/>,
    prioritize:<PrioritizeScatter data={data} setFirstId={setFirstId} firstId={firstId}/>,
    insights:<AiDemo/>
}


  useEffect(() => {
    const featureList = featureListRef.current;
    if (!featureList) return;

    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 1024) return;

      const direction = Math.sign(event.deltaY);
      if (!direction) return;

      if (
        (direction < 0 && activeIndex === 0) ||
        (direction > 0 && activeIndex === features.length - 1)
      ) {
        return;
      }

      event.preventDefault();

      const now = Date.now();
      if (now - lastWheelAt.current < 450) return;

      lastWheelAt.current = now;
      setActive(features[activeIndex + direction].component);
    };

    featureList.addEventListener("wheel", handleWheel, { passive: false });
    return () => featureList.removeEventListener("wheel", handleWheel);
  }, [activeIndex]);

  return (
    <section
      id="features"
      className="relative flex w-full flex-col items-center gap-10 px-3 py-10 md:px-4"
    >
      <div
        className="flex flex-col items-center text-center gap-3.5 max-w-3xl mx-auto"
        data-reveal
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-(--text-primary) leading-tight">
          Features
        </h2>
        <p className="text-base sm:text-lg text-(--text-secondary) max-w-xl font-normal leading-relaxed">
          Bring clarity to chaotic planning. Vote on features live, map impact
          versus effort, and let AI surface alignment gaps before you build.
        </p>
      </div>
      <div
        className="grid w-full max-w-6xl grid-cols-1 gap-6 rounded-3xl border border-[color-mix(in_srgb,var(--border-color)_82%,var(--accent-primary))] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--accent-primary)_4%,transparent),transparent_38%),var(--bg-surface)] text-3xl p-3 shadow-[0_28px_80px_-48px_color-mix(in_srgb,var(--accent-primary)_28%,transparent)] backdrop-blur-xl sm:p-5 lg:h-[44rem] lg:grid-cols-[0.72fr_1.28fr] lg:gap-8 lg:p-7"
        data-reveal
      >
        <div
          data-lenis-prevent
          ref={featureListRef}
          className="flex w-full flex-row gap-1 md:gap-4 justify-start md:justify-center lg:gap-1 self-center overflow-x-auto border-b border-(--border-color) mask-[linear-gradient(to_right,#000_85%,transparent)] scrollbar-none lg:h-full lg:self-stretch lg:grid lg:grid-rows-6 lg:overflow-y-auto lg:mask-none lg:border-b-0 lg:border-r lg:pr-5"
        >
          {features.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setActive(f.component);
              }}
              className={`group flex shrink-0 cursor-pointer gap-3 border-b-2 p-3 text-left transition-colors duration-300 lg:h-full lg:min-h-0 lg:w-full lg:border-b-0 lg:border-l-2 lg:p-4 ${
                active === f.component
                  ? "border-(--accent-primary)"
                  : "border-transparent lg:border-(--border-color)"
              }`}
            >
              <span className="flex flex-col">
                <span className="font-semibold text-sm lg:text-lg text-(--text-primary) whitespace-nowrap lg:whitespace-normal">
                  {f.feature}
                </span>

                <span
                  className={`hidden overflow-hidden transition-[grid-template-rows,opacity] duration-300 lg:grid group-hover:grid-rows-[1fr] group-hover:opacity-100 ${
                    active === f.component
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <span className="overflow-hidden">
                    <span className="block pt-1 text-xs text-(--text-secondary)">
                      {f.description}
                    </span>
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
       <div
  className="flex w-full flex-col items-center justify-start lg:h-full lg:min-h-0 lg:overflow-y-auto lg:p-6"
>
          <h2 className="text-lg font-semibold tracking-tight text-(--text-primary)">
            {current.feature}
          </h2>
          <p className="text-sm text-(--text-secondary) leading-relaxed">
            {current.text}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-3 w-full"
              >
                {active && components[active]}
              </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
