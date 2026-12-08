//import from area chart props
import { AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
//import data type
import { ChatrtData } from "@/data/dashboard";

export default function AlignmentChart({ data }: { data: ChatrtData[] }) {
  const month = new Date().toLocaleString("en-US", { month: "long" });

  return (
    <AreaChart
      responsive
      data={data}
      style={{
        width: "100%",
        height: "35vh",
        aspectRatio: 1.618,
      }}
      margin={{ right: 10,left:5, top: 5, bottom: 10 }}
    >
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
        dataKey="features"
        type="number"
        domain={[0, 31]}
        axisLine={false}
        tickLine={false}
        tickMargin={8}
        width={28}
        tick={{ fontSize: 11, fill: "var(--text-secondary)", opacity: 0.75 }}
      />
    </AreaChart>
  );
}
