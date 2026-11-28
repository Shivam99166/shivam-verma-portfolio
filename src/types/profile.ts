export interface SocialLink {
  platform: 'github' | 'linkedin' | 'leetcode' | 'email';
  label: string;
  url: string;
}

export interface EducationItem {
  institution: string;
  university: string;
  degree: string;
  field: string;
  cgpa: string;
  notes?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  highlight: string;
  verified: boolean;
  category?: 'Participation' | 'Shortlisted' | 'Qualification' | 'Contribution' | 'Rating' | 'Milestone';
}

export interface DeveloperProfile {
  name: string;
  tagline: string;
  title: string;
  bio: string[];
  education: EducationItem;
  socials: SocialLink[];
  achievements: AchievementItem[];
  resumeUrl?: string;
  contactEmail?: string;
  avatarUrl?: string;
}
