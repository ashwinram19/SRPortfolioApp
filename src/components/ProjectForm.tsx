import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Project } from "@/data/projects";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";
import ImageDropzone from "./ImageDropzone";
import { Loader2 } from "lucide-react";
import ClientCompanyCombobox from "./ClientCompanyCombobox";

// Define the schema for validation
const projectFormSchema = z.object({
  title: z.string().min(2, { message: "Title must be at least 2 characters." }),
  clientCompany: z.string().min(2, { message: "Client company must be specified." }),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1, { message: "Year is invalid." }),
  description: z.string().min(10, { message: "Description must be at least 10 characters." }),
  // Project Cover Image
  coverImageUrl: z.string().min(1, { message: "Project cover image is required." }).default("/placeholder.svg"),
  // Company Thumbnail Image (New Field)
  companyThumbnailUrl: z.string().min(1, { message: "Company thumbnail is required." }).default("/placeholder.svg"),
  reportPdfUrl: z.string().url({ message: "Must be a valid URL." }).default("#"),
});

type ProjectFormValues = z.infer<typeof projectFormSchema>;

interface ProjectFormProps {
  initialData?: Project;
  onSubmit: (data: Omit<Project, "id">) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: initialData ? {
      title: initialData.title,
      clientCompany: initialData.clientCompany,
      year: initialData.year,
      description: initialData.description,
      coverImageUrl: initialData.coverImageUrl,
      companyThumbnailUrl: initialData.companyThumbnailUrl, // Initialize new field
      reportPdfUrl: initialData.reportPdfUrl,
    } : {
      title: "",
      clientCompany: "",
      year: new Date().getFullYear(),
      description: "",
      coverImageUrl: "/placeholder.svg",
      companyThumbnailUrl: "/placeholder.svg", // Default for new project
      reportPdfUrl: "#",
    },
  });

  const handleSubmit = (values: ProjectFormValues) => {
    onSubmit(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Sustainable Future Initiative" {...field} disabled={isSubmitting} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="clientCompany"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Client Company</FormLabel>
                <FormControl>
                  <ClientCompanyCombobox 
                    value={field.value} 
                    onChange={field.onChange} 
                    disabled={isSubmitting} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="e.g., 2024" 
                    {...field} 
                    onChange={e => field.onChange(parseInt(e.target.value))} 
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="coverImageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Cover Image (Drag & Drop or Click)</FormLabel>
                  <FormControl>
                    <ImageDropzone 
                      value={field.value} 
                      onChange={field.onChange} 
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="companyThumbnailUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Thumbnail (Drag & Drop or Click)</FormLabel>
                  <FormControl>
                    <ImageDropzone 
                      value={field.value} 
                      onChange={field.onChange} 
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        
        <FormField
          control={form.control}
          name="reportPdfUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Report PDF URL</FormLabel>
              <FormControl>
                <Input placeholder="#" {...field} disabled={isSubmitting} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Detailed description of the project..." rows={4} {...field} disabled={isSubmitting} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Save Changes" : "Add Project"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProjectForm;