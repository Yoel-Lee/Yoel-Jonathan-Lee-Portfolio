import { useCallback, useState } from "react";
import Section from "./Section";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";
import { projects } from "../data/projects";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section id="projects" title="Featured Projects" intro="A selection of personal and academic work. Open a project to see the problem, my role, and the details.">
      {projects.length === 0 ? (
        <p className="text-mute">No projects yet. Add one in src/data/projects.js.</p>
      ) : (
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
          ))}
        </div>
      )}
      {selected && <ProjectDetail project={selected} onClose={close} />}
    </Section>
  );
}
