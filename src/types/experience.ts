export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string; // e.g. "Summer Internship 2024" or verified dates
  summary: string;
  responsibilities: string[];
  technologies: string[];
  associatedProjectId?: string;
  attributionNote: string; // explicitly details individual vs team contribution
}
