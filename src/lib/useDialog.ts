import { RefObject, useEffect } from "react";

const FOCUSABLE = "a[href], button:not([disabled])";

/** While open: lock page scroll, keep Tab inside the panel, close on Escape. */
export const useDialog = (open: boolean, panelRef: RefObject<HTMLElement>, onClose: () => void) => {
  useEffect(() => {
    if (!open) return;

    const focusables = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    // Wait for the animated panel to mount before focusing it.
    const raf = requestAnimationFrame(() => focusables()[0]?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;

      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [open, panelRef, onClose]);
};
