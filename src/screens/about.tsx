import { ArrowUpRight } from "lucide-react";
import Portrait from "../components/Portrait";
import Panel from "../components/Panel";
import { socialLinks } from "../constants/url";

const About = () => (
  <Panel id="about" surface="paper" title="About me">
    <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-[260px_1fr] md:items-center lg:grid-cols-[320px_1fr] lg:gap-x-20">
      <Portrait />

      <div className="max-w-[75ch] text-[0.95rem] lg:text-[1.05rem]">
        <h3 className="max-w-[20ch] font-serif text-subtitle">I care about the parts people don&apos;t notice.</h3>
        <p className="mt-4">
          I finished my Bachelor&apos;s in Software Engineering at GCES in 2026, with a CGPA of 3.63 out of 4. In my
          final-year project, the part I enjoyed most wasn&apos;t building the pipeline. It was designing the
          experiment around it, and seeing how little a single leaderboard number can tell you.
        </p>
        <p className="mt-3">
          Alongside that, I&apos;ve spent two years shipping production software, most recently MCP features and data enrichment tools at
          SyncGTM. It&apos;s taught me to write code other people can run, which matters for reproducible research too.
        </p>

        <div className="mt-5 border-l-2 border-accent pl-5">
          <p className="label">Current focus</p>
          <p className="mt-1.5">
            I&apos;m open to research collaborations on retrieval-augmented generation, LLM evaluation, and NLP over
            dense documents like legal text. If you&apos;re working on one of these, I&apos;d love to hear about it.
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-7">
          {socialLinks
            .filter(({ label }) => label !== "Email")
            .map(({ label, url }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="link">
                {label}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
        </div>
      </div>
    </div>
  </Panel>
);

export default About;
