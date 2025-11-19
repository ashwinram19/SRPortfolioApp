import React, { useState } from "react";
import { Project } from "@/data/projects";
import { getProjects, addProject, updateProject, deleteProject } from "@/utils/projectStorage";
import ProjectTable from "@/components/ProjectTable";
import ProjectForm from "@/components/ProjectForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "@/hooks/queryKeys";
import { showSuccess, showError } from "@/utils/toast";
import { Skeleton } from "@/components/ui/skeleton";

const AdminDashboard = () => {
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);

  // 1. Fetch Projects (Read)
  const { data: projects, isLoading, isError } = useQuery({
    queryKey: projectKeys.lists(),
    queryFn: getProjects,
  });

  // 2. Add/Update Project (Mutate)
  const projectMutation = useMutation({
    mutationFn: (data: Omit<Project, "id">) => {
      if (editingProject) {
        return updateProject(editingProject.id, data);
      } else {
        return addProject(data);
      }
    },
    onSuccess: () => {
      // Invalidate the query to refetch the list and update the UI
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      showSuccess(editingProject ? "Project updated successfully!" : "Project added successfully!");
      setIsFormOpen(false);
      setEditingProject(undefined);
    },
    onError: (error) => {
      console.log("Mutation error:", error);
      showError(`Failed to ${editingProject ? 'update' : 'add'} project.`);
    },
  });

  // 3. Delete Project (Mutate)
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () => {
      // Invalidate the query to refetch the list and update the UI
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      // Success toast is handled in ProjectTable after confirmation
    },
    onError: (error) => {
      console.log("Delete error:", error);
      showError("Failed to delete project.");
    },
  });

  const handleAddOrUpdateProject = (data: Omit<Project, "id">) => {
    projectMutation.mutate(data);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingProject(undefined);
  };

  const handleOpenForm = () => {
    setEditingProject(undefined); // Ensure we are in 'add' mode
    setIsFormOpen(true);
  }

  const isMutating = projectMutation.isPending || deleteMutation.isPending;

  return (
    <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard: Project Management</h1>

      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xl font-medium">
            {editingProject ? `Edit Project: ${editingProject.title}` : "Project Form"}
          </CardTitle>
          {!isFormOpen && (
            <Button onClick={handleOpenForm} className="flex items-center gap-2" disabled={isMutating}>
              <PlusCircle className="h-4 w-4" /> Add Project
            </Button>
          )}
        </CardHeader>
        {isFormOpen && (
          <CardContent className="pt-4">
            <ProjectForm 
              initialData={editingProject}
              onSubmit={handleAddOrUpdateProject}
              onCancel={handleCancel}
              isSubmitting={projectMutation.isPending}
            />
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-medium">Existing Projects ({projects?.length ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-2 text-muted-foreground">Loading projects...</p>
            </div>
          ) : isError ? (
            <div className="text-center py-10 text-destructive">
              Failed to load projects from storage.
            </div>
          ) : (
            <ProjectTable 
              projects={projects || []} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
              isDeleting={deleteMutation.isPending}
            />
          )}
        </CardContent>
      </Card>
      
      {/* Global loading indicator for mutations */}
      {isMutating && (
        <div className="fixed bottom-4 right-4 p-3 bg-primary text-primary-foreground rounded-lg shadow-lg flex items-center gap-2 z-50">
          <Loader2 className="h-4 w-4 animate-spin" />
          Saving data...
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;