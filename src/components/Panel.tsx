import type { ReactNode } from "react";

export type Surface = "paper" | "brown" | "gold" | "blue" | "green" | "red";

interface PanelProps {
  id: string;
  title: string;
  surface: Surface;
  description?: string;
  // Controls set on the title's row.
  aside?: ReactNode;
  children: ReactNode;
}

/** A section as a sheet of colour, its rounded top lying over the one before. */
const Panel = ({ id, title, surface, description, aside, children }: PanelProps) => (
  <section id={id} aria-labelledby={`${id}-heading`} data-surface={surface} className="panel">
    <header className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
      <div>
        <h2 id={`${id}-heading`} className="whitespace-pre-line font-serif text-title">
          {title}
        </h2>
        {description && <p className="mt-3 text-[1.05rem] text-muted">{description}</p>}
      </div>
      {aside}
    </header>
    {children}
  </section>
);

export default Panel;
