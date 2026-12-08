export type ThemeMode = 'dark' | 'light' | 'system';

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  problemStatement: string;
  whyBuilt: string;
  howItWorks: string[];
  techStack: string[];
  myRole: string;
  features: string[];
  status: 'Completed' | 'Hackathon Prototype' | 'Simulation' | 'Discontinued' | 'Active';
  githubUrl?: string;
  liveUrl?: string;
  images: string[];
  bannerImage: string;
  highlights?: string[];
}

export interface PullRequest {
  id: number;
  repo: string;
  repoName: string;
  title: string;
  url: string;
  status: 'merged' | 'landed' | 'open' | 'closed';
  date?: string;
  description: string;
  type: 'core' | 'docs' | 'infra' | 'feature' | 'fix';
  commitSha?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  grade?: string;
  credentialId?: string;
  verifyUrl?: string;
  imageUrl: string;
  category: 'AI & Data' | 'Programming' | 'Quantitative Finance' | 'Hackathons';
  description: string;
  keySkills: string[];
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    level: string;
    context: string;
    icon?: string;
  }[];
}
