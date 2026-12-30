import Panel from "../components/Panel";
import SkillIcon from "../components/SkillIcon";
import { accentAt } from "../constants/colors";
import { skillGroups } from "../constants/data";

const Skills = () => (
  <Panel id="skills" surface="green" title="Skills" description="What I reach for, and where I've used it.">
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map(({ label, items, usedIn }, i) => (
        <li key={label} data-surface="paper" className="flex flex-col rounded-2xl bg-card text-body p-5 sm:p-6">
          <h3 className="font-serif text-[1.9rem] leading-tight tracking-[-0.01em]">{label}</h3>
          <ul className="mb-6 mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
            {items.map((item) => (
              <li key={item} className="group flex items-center gap-2.5 text-[0.95rem] font-medium leading-tight">
                <span
                  className="transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-125"
                  style={{ color: accentAt(i) }}
                >
                  <SkillIcon name={item} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-auto border-t border-accent/20 pt-4 text-sm text-muted">Used in {usedIn.join(", ")}</p>
        </li>
      ))}
    </ul>
  </Panel>
);

export default Skills;
