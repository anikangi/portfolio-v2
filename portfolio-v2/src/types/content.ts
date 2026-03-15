export interface NavItem {
  label: string;
  href: string;
  isButton?: boolean;
}

export interface ExperienceItem {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string | 'Present';
  description?: string;
}

export interface ProjectItem {
  title: string;
  description?: string;
  oneLiner?: string;
  link?: string;
  github?: string;
}

export interface AboutContent {
  intro: string;
  quote: string;
  philosophy: string[];
  interests: string[];
}

export interface ContactContent {
  tagline: string;
  email: string;
  links: {
    github?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface SiteContent {
  nav: NavItem[];
  resumeUrl: string;
  landing: {
    greeting: string;
    oneLiner: string;
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  about: AboutContent;
  contact: ContactContent;
}
