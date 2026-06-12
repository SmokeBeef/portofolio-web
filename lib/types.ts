export interface Profile {
  name: string;
  avatar: string;
  class: string;
  title: string;
  bio: string;
  hp: number;
  mp: number;
  crit: number;
  cta: string;
}

export interface Contact {
  ico: string;
  label: string;
  url: string;
}

export interface Skill {
  name: string;
  level: number;
  cat: string;
}

export type Rarity = "common" | "rare" | "epic" | "legendary";

export interface Project {
  icon: string;
  title: string;
  desc: string;
  tags: string[];
  rarity: Rarity;
  link?: string;
}

export interface Job {
  role: string;
  company: string;
  period: string;
  active: boolean;
  desc: string;
}

export interface PortfolioData {
  profile: Profile;
  contacts: Contact[];
  skills: Skill[];
  projects: Project[];
  history: Job[];
}
