import ProjectCard from "../components/ProjectCard";
import Panel from "../components/Panel";
import { projects } from "../constants/data";

const Work = () => (
  <Panel id="work" surface="gold" title="Personal work" description="Things I've designed and built end to end.">
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <ProjectCard key={project.title} project={project} index={i} />
      ))}
    </div>
  </Panel>
);

export default Work;
