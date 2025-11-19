import { Project } from "@/data/projects";

const STORAGE_KEY = "sr_projects";

const initialMockProjects: Project[] = [
  {
    id: "p1",
    title: "Sustainable Future Initiative",
    year: 2024,
    clientCompany: "GreenCorp Energy",
    coverImageUrl: "/placeholder.svg",
    reportPdfUrl: "#",
    description: "A comprehensive report on renewable energy adoption and carbon footprint reduction.",
  },
  {
    id: "p2",
    title: "Community Impact Assessment 2023",
    year: 2023,
    clientCompany: "City Builders Inc.",
    coverImageUrl: "/placeholder.svg",
    reportPdfUrl: "#",
    description: "Analyzing the social and economic impact of urban development projects.",
  },
  {
    id: "p3",
    title: "Ethical Sourcing Audit",
    year: 2024,
    clientCompany: "Global Retail Co.",
    coverImageUrl: "/placeholder.svg",
    reportPdfUrl: "#",
    description: "Detailed audit of supply chain ethics and labor practices across international operations.",
  },
  {
    id: "p4",
    title: "Water Conservation Strategy",
    year: 2023,
    clientCompany: "Aqua Solutions",
    coverImageUrl: "/placeholder.svg",
    reportPdfUrl: "#",
    description: "Developing and implementing strategies for industrial water usage reduction.",
  },
  {
    id: "p5",
    title: "Digital Inclusion Program",
    year: 2022,
    clientCompany: "Tech Innovators Ltd.",
    coverImageUrl: "/placeholder.svg",
    reportPdfUrl: "#",
    description: "A project focused on bridging the digital divide in underserved communities.",
  },
];

// Helper function to save projects to Local Storage
function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// Initialize data if local storage is empty or corrupted
function initializeProjects(): Project[] {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    try {
      const projects = JSON.parse(storedData) as Project[];
      // Ensure all projects have an ID (for safety)
      if (projects.every(p => p.id)) {
        return projects;
      }
    } catch (e) {
      console.error("Failed to parse stored projects, resetting data.", e);
    }
  }

  // If initialization fails or data is missing, use mock data
  saveProjects(initialMockProjects);
  return initialMockProjects;
}

export function getProjects(): Project[] {
  return initializeProjects();
}

export function addProject(projectData: Omit<Project, "id">): Project {
  const projects = getProjects();
  const newProject: Project = {
    ...projectData,
    id: crypto.randomUUID(),
  };
  projects.push(newProject);
  saveProjects(projects);
  return newProject;
}

export function updateProject(id: string, projectData: Omit<Project, "id">): Project | undefined {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === id);

  if (index !== -1) {
    const updatedProject: Project = { id, ...projectData };
    projects[index] = updatedProject;
    saveProjects(projects);
    return updatedProject;
  }
  return undefined;
}

export function deleteProject(id: string): boolean {
  const projects = getProjects();
  const initialLength = projects.length;
  const newProjects = projects.filter(p => p.id !== id);

  if (newProjects.length < initialLength) {
    saveProjects(newProjects);
    return true;
  }
  return false;
}