import React, { useState, useEffect, useCallback } from "react";
import { Project } from "@/data/projects";
import { getProjects, addProject, updateProject, deleteProject } from "@/utils/projectStorage";
import ProjectTable from "@/components/ProjectTable";
import ProjectForm from "@/components/ProjectForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Loader2 } from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";
import BackButton from "@/components/BackButton"; // Added BackButton import

const AdminDashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);
  const [isMutating, setIsMutating] = useState(false); // Combined mutation state

  const fetchProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getProjects();
      setProjects(data);
      setIsError(false);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleAddOrUpdateProject = async (data: Omit<Project, "id">) => {
    setIsMutating(true);
    try {
      if (editingProject) {
        await updateProject(editingProject.id, data);
        showSuccess("Project updated successfully!");
      } else {
        await addProject(data);
        showSuccess("Project added successfully!");
      }
      
      // Refetch data after successful mutation
      await fetchProjects(); 
      
      setIsFormOpen(false);
      setEditingProject(undefined);
    } catch (error) {
      console.error("Mutation error:", error);
      showError(`Failed to ${editingProject ? 'update' : 'add'} project.`);
    } finally {
      setIsMutating(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsMutating(true);
    try {
      await deleteProject(id);
      showSuccess("Project deleted successfully!");
      
      // Refetch data after successful deletion
      await fetchProjects(); 
    } catch (error) {
      console.error("Delete error:", error);
      showError("Failed to delete project.");
    } finally {
      setIsMutating(false);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingProject(undefined);
  };

  const handleOpenForm = () => {
    setEditingProject(undefined); // Ensure we are in 'add' mode
    setIsFormOpen(true);
  }

  return (
    <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <BackButton fallbackPath="/admin/login" forceFallback={true} />
      </div>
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
              isSubmitting={isMutating}
            />
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-medium">Existing Projects ({projects.length})</CardTitle>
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
              projects={projects} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
              isDeleting={isMutating}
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