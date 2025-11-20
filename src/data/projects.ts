export interface Project {
  id: string;
  title: string;
  year: number;
  clientCompany: string;
  coverImageUrl: string; // Project specific cover/thumbnail
  companyThumbnailUrl: string; // Company specific thumbnail (used for grouping pages)
  reportPdfUrl: string; // Link to the PDF report
  description: string;
}