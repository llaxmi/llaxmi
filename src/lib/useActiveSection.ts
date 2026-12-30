import { useEffect, useState } from "react";

/** The id of the section now sitting under the sticky header. */
export const useActiveSection = () => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const read = () => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header")) || 0;
      const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
      // The last section can be too short to ever reach the header.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const current = atEnd
        ? sections[sections.length - 1]
        : sections.filter((s) => s.getBoundingClientRect().top <= header).pop();
      setActive(current?.id ?? "home");
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return active;
};
