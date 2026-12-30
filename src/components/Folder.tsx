import { useEffect, useRef, useState } from "react";
import fallback from "../assets/prints/folder.webp";
import airCanvas from "../assets/prints/aircanvas.jpg";
import gena from "../assets/prints/gena.jpg";
import ideaPulse from "../assets/prints/ideapulse.jpg";
import tosRag from "../assets/prints/tosrag.jpg";
import wander from "../assets/prints/wander.jpg";
import { funProjects, projects } from "../constants/data";

// Back to front.
const PRINTS: [string, string][] = [
  ["Wander Pokhara", wander],
  ["Air Canvas", airCanvas],
  ["IdeaPulse", ideaPulse],
  ["GENA", gena],
  ["ToS RAG", tosRag],
];

const CARDS = PRINTS.flatMap(([title, print]) => {
  const project = [...projects, ...funProjects].find((p) => p.title === title);
  return project ? [{ title, date: project.date, href: project.githubLink, print }] : [];
});

/**
 * An old paper folder of projects, in 3D. It loads after the text, and every
 * project in it is also linked from the sections below, so it is hidden from
 * screen readers. Browsers without WebGL get a still picture.
 */
const Folder = ({ className = "" }: { className?: string }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const stop = new AbortController();
    let unmount = () => {};
    import("../lib/folderScene")
      .then(({ mountFolder }) => mountFolder(host, CARDS, stop.signal))
      .then((done) => (stop.signal.aborted ? done() : (unmount = done)))
      .catch(() => !stop.signal.aborted && setFailed(true));
    return () => {
      stop.abort();
      unmount();
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden className={className}>
      {failed && <img src={fallback} alt="" className="h-full w-full object-contain p-6 lg:p-10" />}
    </div>
  );
};

export default Folder;
