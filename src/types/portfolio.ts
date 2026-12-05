export type ThemeMode = 'dark' | 'light';

export type ProjectStatus =
  | 'Completed'
  | 'In progress'
  | 'Experiment'
  | 'Archived';

export type SkillLevel =
  | 'Used in projects'
  | 'Used in this project'
  | 'Academic practice'
  | 'Experimented with'
  | 'Learning'
  | 'Exploring';

export type ExplorationStage = 'Learning' | 'Building' | 'Exploring';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  platform: 'github' | 'linkedin' | 'email';
}

export interface MetadataRow {
  label: string;
  value: string;
  href?: string;
}

export interface ProfileData {
  name: string;
  wordmark: string;
  monogram: string;
  roleLabel: string;
  location: string;
  headlineLines: string[];
  heroIntro: string;
  heroCapabilities: string[];
  summaryPanelBio: string;
  summaryMetadata: MetadataRow[];
  focusStripTitle: string;
  focusStripItems: string[];
  aboutTitle: string;
  aboutParagraphs: string[];
  workflowPrinciples: {
    step: string;
    title: string;
    detail: string;
  }[];
  education: {
    programme: string;
    format: string;
    period: string;
    stage: string;
    location: string;
    notes: string;
  };
  contact: {
    heading: string;
    message: string;
    email?: string;
  };
  socials: SocialLink[];
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
  context: string;
  isPractical: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  approach: string;
  implementationDetails: string[];
  challengesAndLessons: string[];
  limitationsAndNextSteps: string[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  summary: string;
  problem: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface ExplorationTopic {
  title: string;
  stage: ExplorationStage;
  note: string;
}
