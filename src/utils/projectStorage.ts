import { Project } from "@/data/projects";

const STORAGE_KEY = "sr_projects";
const NETWORK_DELAY = 500; // Simulate network latency

// Mock Data Setup (kept for initial load until real backend is connected)
const clientList = [
  "Aboitiz", "Asian Development Bank", "AGRI EXIM", "ALLIANCE GLOBAL GROUP INC.",
  "Ayala Corp", "Cosco", "DBP", "Deep C", "DMC", "EMI", "Empire East", "GERI",
  "Maynilad", "MBTC", "Megaworld", "Metro Pacific Investment Corporation (MPIC)",
  "MREIT", "Puregold", "Shang", "The Keepers", "First Gen (FGP)", "Keppel(KPPI)",
  "Kraft of Asia (KOA)", "Land Bank of the Philippines", "Philex Miining Corp",
  "PLDT", "Security Bank", "Semirara Mining and Power Corporation", "SIPCOR",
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

// Helper function to save projects to Local Storage (synchronous internal helper)
function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

// Initialize data if local storage is empty or corrupted (synchronous internal helper)
function initializeProjects(): Project[] {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    try {
      const projects = JSON.parse(storedData) as Project[];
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

// --- ASYNCHRONOUS API SIMULATION FUNCTIONS ---

export async function getProjects(): Promise<Project[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real app, this would be an API fetch call
      const projects = initializeProjects();
      resolve(projects);
    }, NETWORK_DELAY);
  });
}

export async function addProject(projectData: Omit<Project, "id">): Promise<Project> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const projects = initializeProjects();
      const newProject: Project = {
        ...projectData,
        id: crypto.randomUUID(),
      };
      projects.push(newProject);
      saveProjects(projects);
      resolve(newProject);
    }, NETWORK_DELAY);
  });
}

export async function updateProject(id: string, projectData: Omit<Project, "id">): Promise<Project> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const projects = initializeProjects();
      const index = projects.findIndex(p => p.id === id);

      if (index !== -1) {
        const updatedProject: Project = { id, ...projectData };
        projects[index] = updatedProject;
        saveProjects(projects);
        resolve(updatedProject);
      } else {
        reject(new Error("Project not found"));
      }
    }, NETWORK_DELAY);
  });
}

export async function deleteProject(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const projects = initializeProjects();
      const initialLength = projects.length;
      const newProjects = projects.filter(p => p.id !== id);

      if (newProjects.length < initialLength) {
        saveProjects(newProjects);
        resolve();
      } else {
        reject(new Error("Project not found"));
      }
    }, NETWORK_DELAY);
  });
}