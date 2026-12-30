import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { navigation } from "../constants/data";
import { scrollToSection } from "../lib/scroll";
import { useDialog } from "../lib/useDialog";
import ResumeButton from "./ResumeButton";

interface NavOverlayProps {
  open: boolean;
  onClose: () => void;
}

const NavOverlay = ({ open, onClose }: NavOverlayProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialog(open, panelRef, onClose);

  // Close the mobile menu when the desktop layout becomes active.
  useEffect(() => {
    if (!open) return;
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && onClose();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          data-surface="brown"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-surface px-gutter pb-8 text-body lg:hidden"
        >
          <div className="flex h-header shrink-0 items-center justify-between">
            <span className="font-serif text-[2rem] leading-none tracking-[-0.02em]">
              laxmi<span className="text-accent">.</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="-mr-2 flex h-11 w-11 items-center justify-center"
            >
              <X size={22} aria-hidden />
            </button>
          </div>

          <nav aria-label="Sections" className="mt-6">
            {navigation.map(({ title, target, surface }) => (
              <a
                key={target}
                href={`#${target}`}
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  history.pushState(null, "", `#${target}`);
                  // Let the page's scroll lock lift first.
                  setTimeout(() => scrollToSection(target), 50);
                }}
                className="flex items-center gap-4 py-2 font-serif text-[2.6rem] leading-tight tracking-[-0.02em]"
              >
                <span aria-hidden data-surface={surface} className="frayed h-8 w-6 shrink-0 bg-surface" />
                {title}
              </a>
            ))}
          </nav>

          <ResumeButton inline className="mt-auto pt-8" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NavOverlay;
