
export type CardId =
  | "quick-wins"
  | "team-alignment"
  | "your-votes"
  | "time-to-decision";

export type StatCard = {
  id: CardId;
  title: string;
  value:string;
  hint: string;
  trend: "up-good" | "down-good" | "none";
};

export const cards: StatCard[] = [
  {
    id: "quick-wins",
    title: "Quick wins",
    value:'17',
    hint: "of 50 features",
    trend: "none",
  },
  {
    id: "team-alignment",
    title: "Team alignment",
    value:'89%',
    hint: "+6% vs last month",
    trend: "up-good",
  },
  {
    id: "your-votes",
    title: "Your votes",
    value:'54',
    hint: "of 150 votes",
    trend: "none",
  },
  {
    id: "time-to-decision",
    title: "Time to decision",
    value:'26min',
    hint: "-45% vs last month",
    trend: "down-good",
  },
];

export type ChatrtData={
  date:string,
  features:number,
  alignment:number
}

export const chartData:ChatrtData[]=[
  { date: "Nov 02", features: 12,  alignment: 62 },
  { date: "Nov 09", features: 41,  alignment: 71 },
  { date: "Nov 16", features: 83,  alignment: 79 },
  { date: "Nov 23", features: 118, alignment: 86 },
  { date: "Nov 30", features: 148, alignment: 91 },
]