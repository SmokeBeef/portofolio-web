import profile from "@/data/profile.json";
import contacts from "@/data/contacts.json";
import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import history from "@/data/history.json";
import type { PortfolioData } from "./types";

export function getPortfolio(): PortfolioData {
  return { profile, contacts, skills, projects, history } as PortfolioData;
}
