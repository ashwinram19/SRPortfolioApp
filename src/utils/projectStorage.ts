import { Project } from "@/data/projects";

const STORAGE_KEY = "sr_projects";

const clientList = [
  "Aboitiz",
  "Asian Development Bank",
  "AGRI EXIM",
  "ALLIANCE GLOBAL GROUP INC.",
  "Ayala Corp",
  "Cosco",
  "DBP",
  "Deep C",
  "DMC",
  "EMI",
  "Empire East",
  "GERI",
  "Maynilad",
  "MBTC",
  "Megaworld",
  "Metro Pacific Investment Corporation (MPIC)",
  "MREIT",
  "Puregold",
  "Shang",
  "The Keepers",
  "First Gen (FGP)",
  "Keppel(KPPI)",
  "Kraft of Asia (KOA)",
  "Land Bank of the Philippines",
  "Philex Miining Corp",
  "PLDT",
  "Security Bank",
  "Semirara Mining and Power Corporation",
  "SIPCOR",
  "Travellers TIHGI",
];

const initialMockProjects: Project[] = clientList.map((client, index) => ({
  id: `p${index + 1}`,
  title: `Sustainability Report for ${client}`,
  year: 2024 - (index % 3), // Distribute years between 2022, 2023, 2024
  clientCompany: client,
  coverImageUrl: "/placeholder.svg",
  reportPdfUrl: "#",
  description: `Comprehensive ESG performance analysis and strategic recommendations for ${client}. This project focuses on environmental stewardship and social impact.`,
}));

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