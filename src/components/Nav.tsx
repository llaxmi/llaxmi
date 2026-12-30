import { motion, useScroll, useSpring } from "framer-motion";
import { Menu } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { navigation } from "../constants/data";
import { sectionLink } from "../lib/scroll";
import { useActiveSection } from "../lib/useActiveSection";
import NavOverlay from "./NavOverlay";

// The string sags by this many px at its middle. The same curve places each
// flag, so the flags hang from the string rather than floating near it.
const STRING_TOP = 4;
const SAG = 8;
const stringY = (t: number) => STRING_TOP + 4 * SAG * t * (1 - t);

// A small tilt per flag so the string reads as cloth, not a button row.
const TILTS = [-3, 2, -1.5, 2.5, -2, 1.5];

const Nav = () => {
  const [open, setOpen] = useState(false);
  // The flag under the pointer. It and its neighbours flutter, as if a gust
  // caught that part of the string.
  const [gust, setGust] = useState<number | null>(null);
  const active = useActiveSection();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const handleClose = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header data-surface="brown" className="sticky top-0 z-50 bg-surface text-body">
        <div className="flex h-header items-center justify-between gap-6 px-gutter">
          <a {...sectionLink("home")} aria-label="Laxmi, back to top" className="inline-flex min-h-[44px] items-center font-serif text-[2rem] leading-none tracking-[-0.02em]">
            laxmi<span className="text-accent">.</span>
          </a>

          <nav aria-label="Sections" className="relative mr-3 hidden gap-2 self-start pt-[14px] lg:flex xl:gap-3">
            <svg
              aria-hidden
              viewBox="0 0 100 24"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-x-3 top-[14px] h-6 w-[calc(100%+1.5rem)]"
            >
              <path
                d={`M0 ${STRING_TOP} Q50 ${STRING_TOP + 4 * SAG} 100 ${STRING_TOP}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {navigation.map(({ title, target, surface }, i) => {
              const distance = gust === null ? Infinity : Math.abs(i - gust);
              return (
                <span
                  key={target}
                  onMouseEnter={() => setGust(i)}
                  onMouseLeave={() => setGust(null)}
                  className={`relative ${distance <= 1 ? "flutter" : ""}`}
                  style={{
                    marginTop: stringY((i + 0.5) / navigation.length) - 3,
                    ["--gust" as string]: distance === 0 ? 1 : 0.45,
                    ["--gust-delay" as string]: `${distance * 90}ms`,
                  }}
                >
                  <a
                    {...sectionLink(target)}
                    data-surface={surface}
                    aria-current={active === target ? "true" : undefined}
                    className={`frayed block origin-top bg-surface px-2.5 pb-4 pt-2 text-[0.8rem] font-semibold leading-none text-body transition-transform duration-300 ease-out focus-visible:outline-offset-[-4px] xl:px-3 ${
                      active === target ? "translate-y-1.5 scale-110" : "hover:translate-y-0.5"
                    }`}
                    style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
                  >
                    {title}
                  </a>
                </span>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 lg:hidden">
            {/* The same string in miniature, without labels. */}
            <span aria-hidden className="flex gap-1 border-t-[1.5px] border-body">
              {navigation.slice(0, 6).map(({ target, surface }, i) => (
                <span
                  key={target}
                  data-surface={surface}
                  className="frayed h-5 w-4 bg-surface"
                  style={{ rotate: `${TILTS[i]}deg` }}
                />
              ))}
            </span>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
              className="-mr-2 flex h-11 w-11 items-center justify-center"
            >
              <Menu size={22} aria-hidden />
            </button>
          </div>
        </div>

        {/* How far down the page you are. */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
        />
      </header>

      <NavOverlay open={open} onClose={handleClose} />
    </>
  );
};

export default Nav;
