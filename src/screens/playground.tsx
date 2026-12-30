import ProjectCard from "../components/ProjectCard";
import Panel from "../components/Panel";
import { funProjects } from "../constants/data";

export const Playground = () => (
  <Panel id="playground" surface="red" title="Playground" description="Things built for no good reason.">
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {funProjects.map((project, i) => (
        <ProjectCard key={project.title} project={project} index={i} />
      ))}
    </div>
  </Panel>
);
