type Milestone = {
  title: string;
  place: string;
  kind: "work" | "education";
  /** Year and month, such as "2024-10". Both months are included. */
  start: string;
  /** Left out while it is still going on. */
  end?: string;
};

export const milestones: Milestone[] = [
  { title: "Senior Mobile Engineer", place: "social.plus", kind: "work", start: "2026-03" },
  { title: "Web Engineer", place: "social.plus", kind: "work", start: "2024-10", end: "2026-02" },
  {
    title: "Senior Frontend Developer Lead",
    place: "Rezerv (Codigo)",
    kind: "work",
    start: "2024-05",
    end: "2024-11",
  },
  {
    title: "BSc Computing, First Class Honours",
    place: "University of Greenwich",
    kind: "education",
    start: "2022-12",
    end: "2023-12",
  },
  {
    title: "Frontend Developer",
    place: "Rezerv (Codigo)",
    kind: "work",
    start: "2021-10",
    end: "2024-04",
  },
  {
    title: "BE-CEIT, 3rd year",
    place: "Mandalay Technological University",
    kind: "education",
    start: "2016-12",
    end: "2020-12",
  },
];
