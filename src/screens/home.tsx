import { Mail } from "lucide-react";
import Folder from "../components/Folder";
import ResumeButton from "../components/ResumeButton";
import { EMAIL } from "../constants/url";

const LINES = ["I take AI features", "from idea to", "production"];

const Home = () => (
  <section
    id="home"
    aria-labelledby="home-heading"
    data-surface="brown"
    className="relative flex min-h-[calc(100svh-var(--header))] flex-col overflow-hidden bg-surface pb-10 text-body lg:pb-12 lg:max-h-[1000px]"
  >
    <div className="grid flex-1 items-center md:grid-cols-[47fr_53fr]">
      <div className="relative z-10 pl-gutter pr-gutter pt-12 md:py-12 md:pr-0">
        <h1 id="home-heading" className="font-serif text-poster md:text-poster-wide md:whitespace-nowrap">
          {LINES.map((line, i) => (
            // Padding and margin cancel out; they keep descenders inside the mask.
            <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
              <span className="rise block" style={{ ["--delay" as string]: `${i * 110}ms` }}>
                {line}{" "}
              </span>
            </span>
          ))}
        </h1>
        <div className="enter relative mt-8 space-y-7 [--delay:320ms] [--rise:8px]">
          <p className="max-w-[42ch] text-[1.1rem] text-muted">
            Hi, I&apos;m Laxmi, a founding engineer at SyncGTM. I also run experiments on how far AI answers can be trusted.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ResumeButton align="left" className="border-body bg-body text-surface" />
            <a href={`mailto:${EMAIL}`} className="link">
              <Mail size={17} aria-hidden />
              {EMAIL}
            </a>
          </div>
        </div>
      </div>
      <Folder className="h-[92vw] w-full md:h-full md:min-h-[28rem]" />
    </div>
  </section>
);

export default Home;
