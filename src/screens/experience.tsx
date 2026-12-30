import Panel from "../components/Panel";
import { jobs } from "../constants/data";

const Experience = () => (
  <Panel id="experience" surface="paper" title="Professional experience">
    <ul className="divide-y divide-rule">
      {jobs.map(({ company, role, period, place, points, highlights }) => (
        <li key={company} className="split py-10 last:pb-0">
          <div>
            <p className="label">{company}</p>
            <h3 className="mt-2 font-serif text-subtitle">{role}</h3>
            <p className="mt-4">{period}</p>
            <p className="text-muted">{place}</p>
          </div>
          <div className="max-w-[65ch] space-y-4">
            {points.map((point) => (
              <p key={point}>{point}</p>
            ))}
            {highlights && (
              <dl className="grid gap-x-10 gap-y-6 pt-4 sm:grid-cols-2">
                {highlights.map(({ title, detail }) => (
                  <div key={title}>
                    <dt className="font-serif text-2xl leading-tight">{title}</dt>
                    <dd className="mt-1.5 text-[0.95rem] text-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Panel>
);

export default Experience;
