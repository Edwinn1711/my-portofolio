// Page sections in scroll order, matching the ids rendered on the home page.
export const PAGE_SECTION_IDS = [
  "skills",
  "experience",
  "organizations",
  "projects",
  "contact",
] as const;

/**
 * Returns the id of the page section crossing the middle of the viewport,
 * or null while the hero is still in view.
 */
export function getCurrentSectionId(): string | null {
  if (typeof window === "undefined") return null;
  const middle = window.innerHeight / 2;
  let current: string | null = null;
  for (const id of PAGE_SECTION_IDS) {
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top <= middle) current = id;
  }
  return current;
}
