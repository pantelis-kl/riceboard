//import data
import { StatCard } from "@/data/dashboard";
//import icons
import { TrendingDown, TrendingUp } from "lucide-react";

export default function StatCards({ data }: { data: StatCard[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full">
      {data.map((d, index) => {
        const isGood = d.trend === "up-good" || d.trend === "down-good";
        return (
          <div
            key={d.id}
            className="flex flex-col justify-between gap-2 rounded-xl border border-(--border-color) bg-(--bg-primary)/60 p-3 sm:p-3.5 transition-colors hover:border-[color-mix(in_srgb,var(--accent-primary)_40%,var(--border-color))]"
          >
            <h3 className="text-[11px] sm:text-xs font-medium text-(--text-secondary) truncate">
              {d.title}
            </h3>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-(--text-primary) tabular-nums">
              {d.value}
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium">
              {d.trend === "up-good" && (
                <TrendingUp className="size-3.5 shrink-0 text-(--quad-quick)" />
              )}
              {d.trend === "down-good" && (
                <TrendingDown className="size-3.5 shrink-0 text-(--quad-quick)" />
              )}
              <span
                className={
                  isGood ? "text-(--quad-quick)" : "text-(--text-secondary)"
                }
              >
                {d.hint}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
