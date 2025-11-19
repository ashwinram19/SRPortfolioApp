export interface Project {
  id: string;
  title: string;
  year: number;
  clientCompany: string;
  coverImageUrl: string; // Placeholder for thumbnail
  reportPdfUrl: string; // Link to the PDF report
  description: string;
}

export const mockProjects: Project[] = [
  {
    id: "p1",
    title: "Sustainable Future Initiative",
    year: 2024,
    clientCompany: "GreenCorp Energy",
    coverImageUrl: "/placeholder.svg",
    reportPdfUrl: "#", // Placeholder link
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