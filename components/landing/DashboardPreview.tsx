"use client";
//import icons
import { Lock, ChevronDown, ArrowRight } from "lucide-react";
//import components
import StatCards from "../ui/StatCards";
import AlignmentChart from "./AlignmentChart";
//import data
import { cards, getChartData, priorities } from "@/data/dashboard";
//import hooks
import { useState, useEffect } from "react";
import TopPriorities from "../ui/TopPriorities";

export default function DashboardPreview() {

    const [lastDay, setLastDay] = useState(30);
    const [month,setMonth]=useState("")

  useEffect(() => {
    const date = new Date();
    setLastDay(new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate());
    setMonth(date.toLocaleString('en-US',{month:'long'}))
  }, []);

  const chartData = getChartData(lastDay);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--border-color)_82%,var(--accent-primary))] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--accent-primary)_4%,transparent),transparent_38%),var(--bg-surface)] text-left shadow-[0_28px_80px_-48px_color-mix(in_srgb,var(--accent-primary)_28%,transparent)] backdrop-blur-xl">
      <div className="relative flex h-11 justify-center w-full items-center border-b border-(--border-color) bg-(--bg-primary)/70 px-4">
        <div className="flex items-center gap-1.5 rounded-lg border border-(--border-color) bg-(--bg-surface) px-3.5 py-1 text-xs font-medium tracking-tight shadow-2xs">
          <Lock className="size-3 shrink-0 text-green-600 dark:text-green-400" />
          <p className="select-all font-mono text-[11.5px]">
            <span className="text-(--text-secondary)">https://</span>
            <span className="text-(--text-primary)">
              riceboard.app/dashboard
            </span>
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-5 w-full px-3 py-5 md:p-5">
        <div className="flex flex-col gap-3">
          <div className="w-full flex justify-between items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight text-(--text-primary)">
              Welcome back, John
            </h2>
            <span className="rounded-lg bg-(--accent-primary) px-2.5 md:px-3 py-1.5 text-xs sm:text-sm font-medium text-(--bg-surface) whitespace-nowrap">
              + New Session
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-lg text-xs flex gap-1.5 items-center w-fit border border-(--border-color) bg-(--bg-primary)/60 px-2.5 py-1 font-medium text-(--text-secondary) shadow-2xs">
              Last 30 days
              <ChevronDown className="size-3.5 shrink-0" />
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold tracking-tight text-(--text-primary)">
            Overview
          </h2>
          <StatCards data={cards} />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-2.5 sm:gap-3 w-full p-3 sm:p-3.5">
        <div className="flex flex-col gap-5 rounded-xl border border-(--border-color) bg-(--bg-primary)/60 p-3">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-sm md:text-lg font-semibold tracking-tight text-(--text-primary)">
              Prioritized and aligned
            </h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs text-(--text-secondary)">
                <span className="h-0.5 w-5 rounded-full bg-(--accent-primary)" />
                Features
              </span>
              <span className="flex items-center gap-1.5 text-xs text-(--text-secondary)">
                <span className="w-5 border-t-2 border-dashed border-(--chart-aligned)" />
                Alignment
              </span>
            </div>
          </div>
          <AlignmentChart data={chartData} month={month} />
        </div>
        <div className="flex flex-col gap-5 rounded-xl border border-(--border-color) bg-(--bg-primary)/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-(--text-primary) md:text-lg">
              Top priorities
            </h3>
            <span className="flex items-center gap-1 text-xs font-medium text-(--text-secondary)">
              <span>View all</span>
              <ArrowRight className="size-4 shrink-0" />
            </span>
          </div>
          <TopPriorities data={priorities}/>
        </div>
      </div>
    </div>
  );
}
