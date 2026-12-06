import { StatCard } from "@/data/dashboard";

export default function StatCards({ data }: { data: StatCard[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full">
      {data.map((d, index) => (
        <div
          key={d.id}
          className="flex flex-col justify-between gap-2 rounded-xl border border-(--border-color) bg-(--bg-primary)/60 p-3 sm:p-3.5 transition-colors hover:border-[color-mix(in_srgb,var(--accent-primary)_40%,var(--border-color))]"
        >
          <h3 className="text-[11px] sm:text-xs font-medium text-(--text-secondary) truncate">
            {d.title}
          </h3>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-(--text-primary)">
            {d.value}
          </p>
          <p className="text-(--text-secondary)">
            {d.hint}
          </p>
        </div>
      ))}
    </div>
  );
}
