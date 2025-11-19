import React, { useState, useEffect } from "react";
import { Project } from "@/data/projects";
import { getProjects, addProject, updateProject, deleteProject } from "@/utils/projectStorage";
import ProjectTable from "@/components/ProjectTable";
import ProjectForm from "@/components/ProjectForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

const AdminDashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);

  // Load projects on mount
  useEffect(() => {
    setProjects(getProjects());
  }, []);

  const refreshProjects = () => {
    // Force re-read from local storage
    setProjects(getProjects());
  };

  const handleAddOrUpdateProject = (data: Omit<Project, "id">) => {
    if (editingProject) {
      updateProject(editingProject.id, data);
    } else {
      addProject(data);
    }
    
    // Close form and reset editing state
    setIsFormOpen(false);
    setEditingProject(undefined);
    refreshProjects();
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteProject(id);
    refreshProjects();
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
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard: Project Management</h1>

      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xl font-medium">
            {editingProject ? `Edit Project: ${editingProject.title}` : "Project Form"}
          </CardTitle>
          {!isFormOpen && (
            <Button onClick={handleOpenForm} className="flex items-center gap-2">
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
            />
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-medium">Existing Projects ({projects.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectTable 
            projects={projects} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;