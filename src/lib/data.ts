import fs from 'fs/promises';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'data', 'content.json');

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  featured: boolean;
  slug: string;
}

export interface Profile {
  name: string;
  title: string;
  about: string;
  photo: string;
  email: string;
  location: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
  };
}

export interface AboutContent {
  mission: string;
  background: string;
  values: string;
  outsideWork: string;
  services: {
    title: string;
    description: string;
    tags: string[];
    details: string;
  }[];
  process: {
    title: string;
    description: string;
  }[];
  cta: string;
}

export interface ExperienceContent {
  items: {
    role: string;
    company: string;
    duration: string;
    location: string;
    description: string;
    achievements: string[];
  }[];
  education: {
    degree: string;
    school: string;
    year: string;
    details: string;
  }[];
  certifications: {
    name: string;
    issuer: string;
    year: string;
  }[];
  cta: string;
}

export interface VisionContent {
  hero: {
    title: string;
    subtitle: string;
  };
  pillars: {
    title: string;
    description: string;
  }[];
  roadmap: {
    phase: string;
    title: string;
    desc: string;
  }[];
  values: {
    title: string;
    description: string;
  }[];
  cta: string;
}

export interface Content {
  profile: Profile;
  projects: Project[];
  about: AboutContent;
  experience: ExperienceContent;
  vision: VisionContent;
}

export async function getContent(): Promise<Content> {
  const data = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(data);
}

export async function saveContent(content: Content): Promise<void> {
  await fs.writeFile(DATA_PATH, JSON.stringify(content, null, 2), 'utf-8');
}
