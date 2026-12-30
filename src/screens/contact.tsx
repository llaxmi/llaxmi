import { ArrowUpRight } from "lucide-react";
import Panel from "../components/Panel";
import ResumeButton from "../components/ResumeButton";
import { EMAIL, socialLinks } from "../constants/url";

const Contact = () => (
  <Panel id="contact" surface="brown" title={"Let's find out\nwhat holds up."}>
    <p className="max-w-[48ch] text-[1.05rem] text-muted">
      Working on retrieval-augmented generation or LLM evaluation? I&apos;m open to research collaborations.
    </p>
    <a
      href={`mailto:${EMAIL}`}
      className="mt-10 inline-block font-serif text-[clamp(2.1rem,7vw,6.5rem)] leading-none tracking-[-0.02em] text-accent decoration-2 underline-offset-[0.12em] hover:underline"
    >
      {EMAIL}
    </a>
    <div className="mt-8 flex flex-wrap gap-x-8">
      {socialLinks
        .filter(({ label }) => label !== "Email")
        .map(({ label, url }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="link">
            {label}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        ))}
    </div>
    <ResumeButton inline className="mt-6" />
  </Panel>
);

export default Contact;
