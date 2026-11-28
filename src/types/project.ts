export type ProjectCategory = 'Full-Stack' | 'Machine Learning' | 'Systems & APIs';
export type ProjectStatus = 'Completed' | 'In Progress';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'live' | 'paper' | 'demo';
  isExternal: boolean;
}

export interface TechnicalChallenge {
  challenge: string;
  solution: string;
  tradeoff?: string;
}

export interface ProjectScreenshot {
  url: string;
  caption: string;
  alt: string;
}

export interface ArchitectureNode {
  title: string;
  role: string;
  technologies: string[];
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  intendedUsers: string;
  developmentContext?: string;
  teamSize?: string;
  myContribution: string[];
  keyFeatures: string[];
  systemArchitecture: string;
  architectureNodes?: ArchitectureNode[];
  technicalWorkflow?: string[];
  engineeringDecisions?: {
    topic: string;
    decision: string;
    rationale: string;
  }[];
  technicalChallenges: TechnicalChallenge[];
  testingAndValidation?: string[];
  verifiedResults?: string[];
  limitationsAndFutureWork: string[];
  screenshots?: ProjectScreenshot[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  featuredOrder: number;
  featured: boolean;
  links: ProjectLink[];
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  verifiedStatus: {
    repoVerified: boolean;
    demoVerified: boolean;
    hasCaseStudy: boolean;
  };
  caseStudy?: ProjectCaseStudy;
}
