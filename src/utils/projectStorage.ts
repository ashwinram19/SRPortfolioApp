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

// Define specific PDF URLs for certain clients, now indexed by year
const pdfUrlMap: Record<string, Record<number, string>> = {
  "Aboitiz": {
    2024: "https://example.com/aboitiz-sr-2024.pdf",
    2023: "https://example.com/aboitiz-sr-2023.pdf", // Example for multiple years
  },
  "Ayala Corp": {
    2024: "https://example.com/ayala-corp-report-2024.pdf",
    2022: "https://example.com/ayala-corp-report-2022.pdf",
  },
  "Travellers TIHGI": {
    // Correcting the URL to include the protocol for validity
    2024: "https://drive.google.com/file/d/19Ari3ToZE3V4oyKVq4xskzbTXc1SHl6p/view?usp=drive_link"
  }
  // Add more specific client links here:
  // "Client Name": {
  //   2024: "https://yourlink.com/report_2024.pdf",
  //   2023: "https://yourlink.com/report_2023.pdf",
  // },
};

// Define the definitive list of hardcoded default projects
const initialMockProjects: Project[] = clientList.map((client, index) => {
  const year = 2024 - (index % 3); // Distribute years between 2022, 2023, 2024
  
  return {
    id: `p${index + 1}`,
    title: `Sustainability Report for ${client}`,
    year: year,
    clientCompany: client,
    coverImageUrl: "/placeholder.svg", // Project specific cover image
    companyThumbnailUrl: "/placeholder.svg", // Company specific thumbnail default
    // Use the map to assign specific URLs based on client and year, defaulting to '#' if not found
    reportPdfUrl: pdfUrlMap[client]?.[year] || "#", 
    description: `Comprehensive ESG performance analysis and strategic recommendations for ${client}. This project focuses on environmental stewardship and social impact.`, // Placeholder description
  };
});

// Helper function to save projects to Local Storage (synchronous internal helper)
function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

/**
 * Initializes data by merging hardcoded defaults with existing dynamic data from Local Storage.
 * This ensures new hardcoded defaults are added, and user edits to existing projects are preserved.
 */
function initializeProjects(): Project[] {
  let storedProjects: Project[] = [];
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (storedData) {
    try {
      storedProjects = JSON.parse(storedData) as Project[];
      // Basic validation
      if (!Array.isArray(storedProjects) || !storedProjects.every(p => p.id)) {
        storedProjects = []; // Reset if corrupted
        console.warn("Stored projects data corrupted, initializing merge from scratch.");
      }
    } catch (e) {
      console.error("Failed to parse stored projects, starting merge from scratch.", e);
      storedProjects = [];
    }
  }

  // 1. Create a map of existing projects from Local Storage for quick lookup
  const storedMap = new Map<string, Project>();
  const dynamicProjectIds = new Set<string>();

  storedProjects.forEach(p => {
    // Ensure older stored projects have the new field initialized
    if (!p.companyThumbnailUrl) {
        p.companyThumbnailUrl = "/placeholder.svg";
    }
    storedMap.set(p.id, p);
    // Track all IDs present in storage
    dynamicProjectIds.add(p.id);
  });

  const mergedProjects: Project[] = [];

  // 2. Process hardcoded defaults: use stored version if available (preserving edits)
  initialMockProjects.forEach(defaultProject => {
    if (storedMap.has(defaultProject.id)) {
      // If the default project exists in storage, use the stored (potentially edited) version
      // We merge the stored data with the default data, prioritizing stored data, 
      // but ensuring the ID is correct.
      mergedProjects.push({ ...defaultProject, ...storedMap.get(defaultProject.id)! });
      
      // Remove this ID from the set of dynamic IDs so we know what's left (user-added)
      dynamicProjectIds.delete(defaultProject.id);
    } else {
      // This is a new hardcoded default, add it
      mergedProjects.push(defaultProject);
    }
  });

  // 3. Add remaining projects from Local Storage (these are user-added projects)
  storedProjects.forEach(storedProject => {
    if (dynamicProjectIds.has(storedProject.id)) {
      // If the ID is still in dynamicProjectIds, it means it was a user-added project
      mergedProjects.push(storedProject);
    }
  });

  // 4. Save the merged list back to Local Storage
  saveProjects(mergedProjects);
  
  return mergedProjects;
}

// --- ASYNCHRONOUS API SIMULATION FUNCTIONS ---

export async function getProjects(): Promise<Project[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Ensure initialization/merging happens before returning data
      const projects = initializeProjects();
      resolve(projects);
    }, NETWORK_DELAY);
  });
}

export async function getUniqueClientCompanies(): Promise<string[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const projects = initializeProjects();
      const companies = new Set<string>();
      projects.forEach(p => companies.add(p.clientCompany));
      resolve(Array.from(companies).sort());
    }, NETWORK_DELAY / 2); // Faster lookup for UI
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