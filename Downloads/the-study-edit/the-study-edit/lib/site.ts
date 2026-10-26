/**
 * Site-wide settings. Edit the values marked TODO before launch.
 */
export const categories = [
  { id: "planners", label: "Planners" },
  { id: "printables", label: "Printables" },
  { id: "templates", label: "Templates" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "THE STUDY EDIT",
  description:
    "Write-in PDF planners and printables for university students. Use them on an iPad or print them.",
  url: resolveSiteUrl(),
  /** TODO: the address customers should write to. Empty shows a TODO notice on the Contact page. */
  contactEmail: "",
  /** Display currency for every price on the site. Must match your checkout. */
  currency: "USD",
  locale: "en-US",
};

export function categoryLabel(id: CategoryId) {
  return categories.find((c) => c.id === id)?.label ?? id;
}
