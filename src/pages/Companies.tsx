import React, { useState, useEffect, useMemo } from 'react';
import { Project } from "@/data/projects";
import { getProjects } from "@/utils/projectStorage";
import { Skeleton } from "@/components/ui/skeleton";
import CompanyCard from "@/components/CompanyCard";
import BackButton from '@/components/BackButton';

// Define a structure for grouped company data
interface CompanyGroup {
  name: string;
  projectCount: number;
  latestProjectCover: string; // Use the cover image of the latest project as thumbnail
}

const Companies = () => {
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

  // Group projects by clientCompany
  const companiesData: CompanyGroup[] = useMemo(() => {
    if (!allProjects) return [];

    const groups = new Map<string, { count: number, latestYear: number, cover: string }>();

    // Iterate through projects to group them and find the latest cover image
    allProjects.forEach(project => {
      const companyName = project.clientCompany;
      
      if (!groups.has(companyName)) {
        groups.set(companyName, {
          count: 0,
          latestYear: 0,
          // Initialize cover using the dedicated company thumbnail if available, otherwise project cover
          cover: project.companyThumbnailUrl || project.coverImageUrl,
        });
      }
      
      const currentGroup = groups.get(companyName)!;
      currentGroup.count += 1;
      
      // Update cover if this project is newer, prioritizing the dedicated company thumbnail
      if (project.year > currentGroup.latestYear) {
          currentGroup.latestYear = project.year;
          currentGroup.cover = project.companyThumbnailUrl || project.coverImageUrl;
      }
    });

    return Array.from(groups.entries()).map(([name, data]) => ({
      name,
      projectCount: data.count,
      latestProjectCover: data.cover,
    })).sort((a, b) => a.name.localeCompare(b.name)); // Sort alphabetically by company name
  }, [allProjects]);

  if (isLoading) {
    return (
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <BackButton fallbackPath="/portfolio" />
        </div>
        <h1 className="text-4xl font-bold text-center mb-4">Projects by Client Company</h1>
        <p className="text-center text-lg text-muted-foreground mb-10">Loading companies...</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-48 w-full" />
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
        <BackButton fallbackPath="/portfolio" />
      </div>
      <h1 className="text-4xl font-bold text-center mb-4">Projects by Client Company</h1>
      <p className="text-center text-lg text-muted-foreground mb-10">
        Explore our Sustainability Reports grouped by the client company.
      </p>

      {companiesData.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No companies found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {companiesData.map(company => (
            <CompanyCard key={company.name} company={company} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Companies;