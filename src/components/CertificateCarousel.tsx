import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Achievement } from "../constants/data";
import { achievements } from "../constants/data";
import Lightbox from "./Lightbox";
import Panel from "./Panel";

const CertificateCarousel = () => {
  const [active, setActive] = useState<Achievement | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const handleClose = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);

  const updateEdges = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    setEdges({
      start: list.scrollLeft < 8,
      end: list.scrollLeft + list.clientWidth > list.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const step = (direction: 1 | -1) => {
    const list = listRef.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 20),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-md border bg-card transition-colors hover:border-accent hover:bg-accent hover:text-on-accent disabled:pointer-events-none disabled:opacity-40";

  return (
    <Panel
      id="achievements"
      surface="paper"
      title="Achievements"
      aside={
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous achievements" className={arrow}>
            <ArrowLeft size={18} aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label="More achievements" className={arrow}>
            <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      }
    >
      <ul
        ref={listRef}
        onScroll={updateEdges}
        className="no-scrollbar -mx-1 flex snap-x scroll-px-1 gap-5 overflow-x-auto p-1"
      >
        {achievements.map((item) => (
          <li key={item.title} className="w-[min(82vw,460px)] shrink-0 snap-start">
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActive(item);
              }}
              className="group block w-full text-left"
            >
              <img
                src={item.image}
                alt={`${item.title} certificate`}
                loading="lazy"
                className="aspect-[7/5] w-full rounded border bg-card object-contain transition-colors group-hover:border-accent"
              />
              <h3 className="mt-4 font-serif text-[1.6rem] leading-tight tracking-[-0.01em]">{item.title}</h3>
              <p className="label mt-1">
                {item.issuer}, {item.date}
              </p>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox item={active} onClose={handleClose} />
    </Panel>
  );
};

export default CertificateCarousel;
