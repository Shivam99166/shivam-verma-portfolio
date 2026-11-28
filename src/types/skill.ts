export interface SkillItem {
  name: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  skills: SkillItem[];
}
