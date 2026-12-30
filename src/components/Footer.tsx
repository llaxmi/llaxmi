import { sectionLink } from "../lib/scroll";
import Peaks from "./Peaks";

const Footer = () => (
  <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-gutter py-5 font-mono text-small">
    <p>© {new Date().getFullYear()} Laxmi Lamichhane</p>
    <p className="flex items-end gap-2 text-muted">
      <Peaks className="h-4" />
      Made in Pokhara.
    </p>
    <a {...sectionLink("home")} className="inline-flex min-h-[44px] items-center text-accent underline-offset-4 hover:underline">
      Back to top
    </a>
  </footer>
);

export default Footer;
