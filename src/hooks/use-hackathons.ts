import { useState } from 'react';

interface Hackathon {
  title: string;
  date: string;
  description: string;
  technologies?: string[];
  repoLink?: string;
  imagePath?: string;
  status?: 'upcoming' | 'ongoing' | 'completed';
  achievement?: string;
}

export function useHackathons() {
  // You could fetch this from an API or CMS in the future
  const [hackathons, setHackathons] = useState<Hackathon[]>([
    {
      title: "Seneca Food Hackathon 2025",
      date: "Coming Soon",
      description: "An innovative solution for food sustainability using NextJS, AI integration, and REST APIs. Collaborating with industry experts to tackle real-world food security challenges.",
      technologies: ["NextJS", "AI", "REST API"],
      repoLink: "https://github.com/adityatambe31/Seneca-Housing-Hackathon",
      imagePath: "/projects/project-1.png",
      status: "upcoming"
    }
  ]);

  const addHackathon = (hackathon: Hackathon) => {
    setHackathons([...hackathons, hackathon]);
  };

  return {
    hackathons,
    addHackathon
  };
}