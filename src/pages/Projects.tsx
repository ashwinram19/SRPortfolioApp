import React, { useMemo } from 'react';
import { mockProjects, Project } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import { Separator } from "@/components/ui/separator";

const Projects = () => {
  // Group projects by year
  const projectsByYear = useMemo(() => {
    const groups: Record<number, Project[]> = {};
    
    // Sort projects by year descending first
    const sortedProjects = [...mockProjects].sort((a, b) => b.year - a.year);

    sortedProjects.forEach(project => {
      if (!groups[project.year]) {
        groups[project.year] = [];
      }
      groups[project.year].push(project);
    });
    return groups;
  }, []);

  const years = Object.keys(projectsByYear).map(Number).sort((a, b) => b - a);

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-4">Our SR Projects Portfolio</h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        Showcasing our commitment to Social Responsibility through impactful projects worldwide.
      </p>

      {years.map(year => (
        <div key={year} className="mb-12">
          <div className="flex items-center my-6">
            <h2 className="text-3xl font-semibold text-primary mr-4">{year}</h2>
            <Separator className="flex-grow" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projectsByYear[year].map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      ))}
      
      {mockProjects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No projects found.</p>
        </div>
      )}
    </div>
  );
};

export default Projects;