import { useState } from "react";

interface Project {
  title: string;
  description: string;
  imagePath?: string;
  technologies: string[];
  projectLink?: string;
  href: string;
  featured?: boolean;
}

export function useProjects() {
  // You could fetch this from an API or CMS in the future
  const [projects, setProjects] = useState<Project[]>([
    {
      title: "NutriEase",
      description:
        "NutriEase is a full-stack, AI-powered web application for intelligent meal planning, cost-efficient grocery management, and nutrition tracking. It helps users make healthier food choices while minimizing food waste by integrating personalized recommendations, user preferences, and pantry inventory data.",
      imagePath: "/projects/nutriease.png",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "AI/ML",
        "Django",
        "PostgresSQL",
      ],
      href: "/projects/nutriease",
      featured: true,
    },
  ]);
  const addProject = (project: Project) => {
    setProjects([...projects, project]);
  };

  return {
    projects,
    addProject,
  };
}
