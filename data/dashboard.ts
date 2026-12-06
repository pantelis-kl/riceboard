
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
    trend: "up-good",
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