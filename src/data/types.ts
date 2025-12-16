export interface SocialLinks {
  github?: string;
  twitter?: string;
  linkedin?: string;
  email?: string;
  website?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tool' | 'language' | 'other';
}

export interface ExperienceHighlight {
  title: string;
  organization?: string;
  period?: string;
  description: string;
  achievements?: string[];
}

export interface Bio {
  name: string;
  title: string;
  tagline?: string;
  description: string;
  location: string;
  yearsOfExperience: number;
  avatar?: string;
  socialLinks: SocialLinks;
  skills: Skill[];
  experienceHighlights: ExperienceHighlight[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  links?: {
    demo?: string;
    repository?: string;
    documentation?: string;
  };
  featured?: boolean;
  status?: 'completed' | 'in-progress' | 'archived';
  thumbnail?: string;
  screenshots?: string[];
  startDate?: string;
  endDate?: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  description?: string;
  projects: Project[];
}
