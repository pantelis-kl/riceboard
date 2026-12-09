//import type
import { Priority } from "@/data/dashboard";
import { getRice } from "@/utils/getRice";

export default function TopPriorities({ data }: { data: Priority[] }) {
  const maxRice = Math.max(
    ...data.map((item) =>
      getRice(item.reach, item.impact, item.confidence, item.effort),
    ),
  );
  
  return (
    <ol className="flex h-full w-full flex-col justify-between divide-y divide-(--border-color)/50">
      {data.map((d, index) => {
        const rice=getRice(d.reach, d.impact, d.confidence, d.effort)
        const maxWidth=maxRice > 0 ? Math.round((rice / maxRice) * 100) : 0;
        const isVoting = index === 1 || index === 3;

        return(
        <li
          key={d.id}
          className="flex flex-col items-start justify-between gap-3 py-2.5"
        >
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5 w-full">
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
              className={`shrink-0 hidden hidden sm:block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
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
            {rice}
          </p>
            </div>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-(--border-color)/60">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                index === 0
                  ? "bg-(--accent-primary)"
                  : "bg-(--text-secondary)/50"
              }`}
              style={{ width: `${maxWidth}%` }}
            />
        </div>
        {isVoting && (
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-(--quad-quick)">
            <span className="size-1.5 rounded-full bg-(--quad-quick) animate-pulse" />
            Voting now
          </p>
        )}
        </li>
      )})}
    </ol>
  );
}
