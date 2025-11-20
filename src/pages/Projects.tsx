import React, { useMemo, useState, useEffect } from 'react';
import { Project } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import { Separator } from "@/components/ui/separator";
import { getProjects } from "@/utils/projectStorage";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft } from 'lucide-react';
import BackButton from '@/components/BackButton';

const Projects = () => {
  const [searchParams] = useSearchParams();
  const companyFilter = searchParams.get('company');

  const [allProjects, setAllProjects] = useState<Project[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const data = await getProjects();
        setAllProjects(data);
        setIsError(false);
      } catch (error) {
        console.error("Error fetching projects:", error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Filter projects based on companyFilter
  const filteredProjects = useMemo(() => {
    if (!allProjects) return [];
    if (!companyFilter) return allProjects;
    
    return allProjects.filter(p => p.clientCompany === companyFilter);
  }, [allProjects, companyFilter]);


  // Group filtered projects by year
  const projectsByYear = useMemo(() => {
    if (filteredProjects.length === 0) return {};

    const groups: Record<number, Project[]> = {};
    
    // Sort projects by year descending first
    const sortedProjects = [...filteredProjects].sort((a, b) => b.year - a.year);

    sortedProjects.forEach(project => {
      if (!groups[project.year]) {
        groups[project.year] = [];
      }
      groups[project.year].push(project);
    });
    return groups;
  }, [filteredProjects]);

  const years = Object.keys(projectsByYear).map(Number).sort((a, b) => b - a);

  const title = companyFilter 
    ? `SR Projects for ${companyFilter}` 
    : "Our SR Projects Portfolio";
  
  const subtitle = companyFilter
    ? `Showing ${filteredProjects.length} reports.`
    : "Showcasing our commitment to Social Responsibility through impactful projects.";

  if (isLoading) {
    return (
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-4">{title}</h1>
        <p className="text-center text-lg text-muted-foreground mb-10">Loading projects...</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-96 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (isError || !allProjects) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold mb-4 text-destructive">Error</h1>
        <p className="text-xl text-muted-foreground">Failed to load projects. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        {companyFilter ? (
          // Use replace=true to prevent the filtered page from staying in history when navigating back to /companies
          <Link 
            to="/companies" 
            className="inline-flex items-center text-primary hover:underline"
            replace={true} 
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Companies
          </Link>
        ) : (
          <BackButton fallbackPath="/portfolio" />
        )}
      </div>
      
      <h1 className="text-4xl font-bold text-center mb-4">{title}</h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        {subtitle}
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
      
      {filteredProjects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No projects found for {companyFilter || 'this selection'}.</p>
        </div>
      )}
    </div>
  );
};

export default Projects;