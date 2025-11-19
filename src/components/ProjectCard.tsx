import React from "react";
import { Project } from "@/data/projects";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-xl h-full flex flex-col">
      <div className="relative h-48 w-full">
        {/* Placeholder for cover image/thumbnail */}
        <img
          src={project.coverImageUrl}
          alt={`Cover for ${project.title}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
          <a href={project.reportPdfUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="secondary" className="flex items-center gap-2">
              <FileText className="w-4 h-4" /> View Report
            </Button>
          </a>
        </div>
      </div>
      <CardHeader className="pb-2 flex-grow">
        <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
        <CardDescription className="text-sm">
          Client: {project.clientCompany} | Year: {project.year}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">{project.description}</p>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;