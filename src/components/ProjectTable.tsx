import React from "react";
import { Project } from "@/data/projects";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Loader2 } from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface ProjectTableProps {
  projects: Project[];
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

const ProjectTable: React.FC<ProjectTableProps> = ({ projects, onEdit, onDelete, isDeleting }) => {
  
  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete the project: "${title}"?`)) {
      // Trigger mutation in AdminDashboard
      onDelete(id);
      // Show success toast immediately, as the mutation is now responsible for the actual deletion and refetching
      showSuccess(`Deletion request sent for "${title}".`);
    }
  };

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">ID</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Client</TableHead>
            <TableHead className="w-[80px] text-center">Year</TableHead>
            <TableHead className="w-[120px] text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                No projects found.
              </TableCell>
            </TableRow>
          ) : (
            projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium text-xs text-muted-foreground">{project.id.substring(0, 4)}...</TableCell>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell>{project.clientCompany}</TableCell>
                <TableCell className="text-center">{project.year}</TableCell>
                <TableCell className="flex justify-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => onEdit(project)}
                    title="Edit Project"
                    disabled={isDeleting}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    onClick={() => handleDelete(project.id, project.title)}
                    title="Delete Project"
                    disabled={isDeleting}
                  >
                    {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProjectTable;