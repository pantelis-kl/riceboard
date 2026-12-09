//import type
import { Priority } from "@/data/dashboard";
import { getRice } from "@/utils/getRice";

export default function TopPriorities({ data }: { data: Priority[] }) {
  return (
    <ol className="flex h-full w-full flex-col justify-between divide-y divide-(--border-color)/50">
      {data.map((d, index) => (
        <li
          key={d.id}
          className="flex flex-1 items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <p
                className={`w-3.5 shrink-0 text-xs font-medium tabular-nums ${
                  index === 0
                    ? "text-(--accent-primary)"
                    : "text-(--text-secondary)"
                }`}
              >
                {index + 1}
              </p>

              <p className="truncate text-xs font-medium text-(--text-primary) sm:text-sm">
                {d.feature}
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                d.quadrant === "Quick win"
                  ? "bg-(--quad-quick)/12 text-(--quad-quick)"
                  : "bg-(--quad-major)/12 text-(--quad-major)"
              }`}
            >
              {d.quadrant}
            </span>
            <p
            className={`min-w-10 text-right text-xs font-semibold tabular-nums sm:text-sm ${
              index === 0
                ? "text-(--accent-primary)"
                : "text-(--text-secondary)"
            }`}
          >
            {getRice(d.reach, d.impact, d.confidence, d.effort)}
          </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
