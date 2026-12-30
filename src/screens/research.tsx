import { ArrowUpRight } from "lucide-react";
import Panel from "../components/Panel";
import { research } from "../constants/data";

const Research = () => (
  <Panel id="research" surface="blue" title="Research" description="Final-year project, 2026">
    <div className="split">
      <h3 className="max-w-[18ch] font-serif text-subtitle">{research.title}</h3>
      <div className="max-w-[65ch]">
        <p>{research.question}</p>
        <p className="mt-3 text-muted">{research.method}</p>
        <a href={research.githubLink} target="_blank" rel="noopener noreferrer" className="link mt-2">
          Code, data and full write-up
          <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
    </div>
  </Panel>
);

export default Research;
