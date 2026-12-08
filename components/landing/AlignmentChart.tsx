//import from area chart props
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
        aspectRatio: 1.618,
      }}
      margin={{ right: 10, left: 5, top: 5, bottom: 10 }}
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
        stroke="#3b82f6"
        strokeDasharray="5 4"
        strokeWidth={2}
      />
    </AreaChart>
  );
}
