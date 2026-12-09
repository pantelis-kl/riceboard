//imoprt type
import type { Priority } from "@/data/dashboard";
//import functions
import { getRice } from "@/utils/getRice";

export default function TopPriorities({ data }: { data: Priority[] }) {
  if (!data?.length) return null;
  const maxRice = Math.max(
    0,
    ...data.map((item) =>
      getRice(item.reach, item.impact, item.confidence, item.effort),
    ),
  );

  return (
    <div className="flex h-full w-full flex-col justify-between gap-4">
      <ol className="flex h-full w-full flex-col justify-between gap-3">
        {data.map((d, index) => {
          const rice = getRice(d.reach, d.impact, d.confidence, d.effort);
          const maxWidth = maxRice > 0 ? Math.round((rice / maxRice) * 100) : 0;
          const isFirst = index === 0;
          const isQuickWin = d.quadrant === "Quick win";

          return (
            <li
              key={d.id}
              className="flex flex-col justify-between gap-1.5 py-1.5 first:pt-0 last:pb-0"
            >
              <div className="flex w-full min-w-0 items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`w-3.5 shrink-0 text-xs font-medium tabular-nums ${
                      isFirst
                        ? "text-(--accent-primary)"
                        : "text-(--text-secondary)"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <p className="truncate text-xs font-medium text-(--text-primary) sm:text-sm">
                    {d.feature}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full sm:hidden ${
                      isQuickWin ? "bg-(--quad-quick)" : "bg-(--quad-major)"
                    }`}
                  />
                  <span
                    className={`hidden shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium sm:inline-block ${
                      isQuickWin
                        ? "bg-(--quad-quick)/12 text-(--quad-quick)"
                        : "bg-(--quad-major)/12 text-(--quad-major)"
                    }`}
                  >
                    {d.quadrant}
                  </span>
                  <p
                    className={`min-w-10 text-right text-xs font-semibold tabular-nums sm:text-sm ${
                      isFirst
                        ? "text-(--accent-primary)"
                        : "text-(--text-secondary)"
                    }`}
                  >
                    {rice.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="w-full pl-6.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-(--border-color)/60">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isFirst
                        ? "bg-(--accent-primary)"
                        : "bg-(--text-secondary)/50"
                    }`}
                    style={{ width: `${maxWidth}%` }}
                  />
                </div>
              </div>
              <p className="flex items-center gap-1.5 pl-6.5 text-xs font-medium">
                {d.voting ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="size-1.5 animate-pulse rounded-full bg-emerald-500"
                    />
                    <span className="text-emerald-500">Voting now</span>
                  </>
                ) : (
                  <>
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-(--text-secondary)/60"
                    />
                    <span className="text-(--text-secondary)">
                      Aligned · {d.votes ?? 12} votes
                    </span>
                  </>
                )}
              </p>
            </li>
          );
        })}
      </ol>
      <div className="flex gap-4 border-t border-(--border-color)/40 pt-2.5 text-xs text-(--text-secondary) sm:hidden">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-(--quad-quick)"
          />
          <span>Quick wins</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-(--quad-major)"
          />
          <span>Major projects</span>
        </div>
      </div>
    </div>
  );
}
