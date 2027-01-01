import type { CSSProperties } from "react";
import { milestones } from "@/content/milestones";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parse = (yearMonth: string) => {
  const [year, month] = yearMonth.split("-").map(Number);
  return { year, month: MONTHS[month - 1], index: year * 12 + month };
};

const thisMonth = new Date().toISOString().slice(0, 7);
const firstMonth = Math.min(...milestones.map(({ start }) => parse(start).index));
const totalMonths = parse(thisMonth).index + 1 - firstMonth;
const shareOfTimeline = (months: number) => months / totalMonths;

/** "Oct 2024 to Feb 2026", "May to Nov 2024" or "Mar 2026 to present" */
export function formatPeriod(start: string, end?: string) {
  const from = parse(start);
  if (!end) return `${from.month} ${from.year} to present`;

  const to = parse(end);
  const startYear = from.year === to.year ? "" : ` ${from.year}`;
  return `${from.month}${startYear} to ${to.month} ${to.year}`;
}

/** Where a milestone sits on the timeline, from 0 to 1. Both months are included. */
export function positionOf(start: string, end = thisMonth) {
  const from = parse(start).index;
  return {
    "--start": shareOfTimeline(from - firstMonth),
    "--length": shareOfTimeline(parse(end).index + 1 - from),
  } as CSSProperties;
}

export const yearTicks = [2017, 2019, 2021, 2023, 2025].map((year) => ({
  year,
  left: `${shareOfTimeline(parse(`${year}-01`).index - firstMonth) * 100}%`,
}));
