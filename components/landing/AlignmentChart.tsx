"use client";
//import from area chart props
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
//import data type
import { ChartData } from "@/data/dashboard";

export default function AlignmentChart({
  data,
  month,
}: {
  data: ChartData[];
  month: string;
}) {
  return (
    <AreaChart
      responsive
      data={data}
      style={{
        width: "100%",
        height: "35vh",
      }}
      margin={{ right: 10, left: 5, top: 5, bottom: 10 }}
      role="img"
      aria-label="Features prioritized and team alignment over the month"
    >
      <CartesianGrid
        vertical={false}
        stroke="color-mix(in srgb, var(--text-secondary) 28%, transparent)"
        strokeDasharray="3 3"
        yAxisId="left"
      />
      <defs>
        <linearGradient id="riceGradient" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="5%"
            stopColor="var(--accent-primary)"
            stopOpacity={0.28}
          />
          <stop
            offset="95%"
            stopColor="var(--accent-primary)"
            stopOpacity={0}
          />
        </linearGradient>
      </defs>
      <XAxis
        dataKey="date"
        axisLine={false}
        tickLine={false}
        tickMargin={8}
        tick={{ fontSize: 11, fill: "var(--text-secondary)", opacity: 0.75 }}
        label={{
          value: month,
          position: "insideBottom",
          offset: -8,
          fill: "var(--text-secondary)",
          fontSize: 11,
          fontWeight: 500,
        }}
      />
      <YAxis
        yAxisId="left"
        dataKey="features"
        type="number"
        domain={[0, 150]}
        axisLine={false}
        tickLine={false}
        ticks={[0, 75, 150]}
        tickMargin={8}
        width={28}
        tick={{ fontSize: 11, fill: "var(--text-secondary)", opacity: 0.75 }}
      />
      <YAxis
        yAxisId="right"
        orientation="right"
        dataKey="alignment"
        axisLine={false}
        tickLine={false}
        tickMargin={8}
        ticks={[50, 75, 100]}
        width={28}
        domain={[50, 100]}
        tick={{ fontSize: 11, fill: "var(--text-secondary)", opacity: 0.75 }}
        tickFormatter={(v) => `${v}%`}
      />
      <Tooltip
        cursor={{
          stroke: "color-mix(in srgb, var(--text-secondary) 28%, transparent)",
          strokeWidth: 1,
          strokeDasharray: "3 3",
        }}
        content={({ active, payload }) => {
          if (!active || !payload?.length) return null;
          const p = payload[0].payload as ChartData;

          return (
            <div className="min-w-36 rounded-xl border border-[color-mix(in_srgb,var(--border-color)_85%,var(--accent-primary))] bg-(--bg-surface)/95 p-2.5 text-xs shadow-[0_12px_32px_-8px_rgba(0,0,0,0.28)] backdrop-blur-md">
              <p className="border-b border-(--border-color) pb-1.5 text-[11px] font-medium tracking-tight text-(--text-secondary)">
                {p.date} {month}
              </p>
              <div className="mt-1.5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-(--text-secondary)">
                    <span className="h-0.5 w-5 rounded-full bg-(--accent-primary)" />
                    Features
                  </span>
                  <span className="font-semibold tabular-nums text-(--text-primary)">
                    {p.features}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-(--text-secondary)">
                    <span className="w-5 border-t-2 border-dashed border-(--chart-aligned)" />
                    Alignment
                  </span>
                  <span className="font-semibold tabular-nums text-(--text-primary)">
                    {p.alignment}%
                  </span>
                </div>
              </div>
            </div>
          );
        }}
      />
      <Area
        dataKey="features"
        yAxisId="left"
        type="monotone"
        fill="url(#riceGradient)"
        stroke="var(--accent-primary)"
        strokeWidth={2}
      />
      <Area
        dataKey="alignment"
        yAxisId="right"
        type="monotone"
        fill="none"
        stroke="var(--chart-aligned)"
        strokeDasharray="5 4"
        strokeWidth={2}
      />
    </AreaChart>
  );
}
