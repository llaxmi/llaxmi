import type { MouseEvent } from "react";

/** Scroll so the section starts just under the sticky header. */
export const scrollToSection = (id: string, smooth = true) => {
  const el = document.getElementById(id);
  if (!el) return;

  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header")) || 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // The extra pixel tucks the section's top rule under the header's.
  const top = el.getBoundingClientRect().top + window.scrollY - header + 1;
  window.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
};

/** Click handler for in-page links; the href still works without it. */
export const sectionLink = (id: string) => ({
  href: `#${id}`,
  onClick: (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, "", `#${id}`);
    scrollToSection(id);
  },
});
