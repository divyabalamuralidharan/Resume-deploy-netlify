export interface SocialLink {
  label: string;
  href: string;
}

export interface Metric {
  label: string;
  value: number;
  suffix?: string;
}

export interface SkillCategory {
  title: string;
  skills: Array<{
    name: string;
    level: number;
  }>;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  impact: string;
  responsibilities: string[];
  repoUrl?: string;
  repoLinks?: Array<{
    label: string;
    href: string;
  }>;
}

export interface AchievementItem {
  title: string;
  description: string;
  type: "Certification" | "Award" | "Recognition" | "Milestone";
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location: string;
}

export interface PortfolioData {
  fullName: string;
  designation: string;
  intro: string;
  summary: string;
  yearsOfExperience: number;
  typingRoles: string[];
  metrics: Metric[];
  strengths: string[];
  socialLinks: SocialLink[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  contact: ContactInfo;
  resumeFile: string;
  resumePreviewFile: string;
}
