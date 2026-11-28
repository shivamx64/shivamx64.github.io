import { EmptyState } from "@/components/shared/empty-state";
import { Reveal } from "@/components/motion/reveal";
import type { ContentEntry, ProjectFrontmatter } from "@/types/content";

import { ProjectCard } from "./project-card";

type ProjectListProps = {
  projects: Array<ContentEntry<ProjectFrontmatter>>;
};

export function ProjectList({ projects }: ProjectListProps) {
  if (!projects.length) {
    return (
      <EmptyState
        title="No projects published yet"
        description="The next build note will show up here."
      />
    );
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      {projects.map((project, index) => (
        <Reveal key={project.slug} delay={(index % 2) * 60}>
          <ProjectCard project={project} index={index} />
        </Reveal>
      ))}
    </div>
  );
}
