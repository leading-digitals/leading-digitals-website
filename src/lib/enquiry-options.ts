import { solutions } from "./site";

/** Form option lists, shared by the browser form and the server schema. No zod here, so it stays out of the browser bundle. */
export const serviceOptions = [
  ...solutions.map((s) => ({ value: s.slug, label: s.title })),
  { value: "orgaviahr", label: "OrgaviaHR demonstration" },
  { value: "not-sure", label: "Not sure yet" },
];
export const timelineOptions = ["As soon as possible", "1 to 3 months", "3 to 6 months", "Flexible"];
export const orgSizeOptions = ["1 to 10 people", "11 to 50 people", "51 to 200 people", "More than 200 people"];
