import { useState } from 'react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  skills: string[];
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export function useAboutSection() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    // You can populate this with your team members
    // Example:
    {
      name: "John Doe",
      role: "Full Stack Developer",
      bio: "Passionate about creating elegant solutions to complex problems.",
      imageUrl: "/team/member1.jpg",
      skills: ["React", "Node.js", "TypeScript"],
      socialLinks: {
        github: "https://github.com/johndoe",
        linkedin: "https://linkedin.com/in/johndoe",
      }
    }
  ]);
  
  // Example stats for the About section
  const stats = {
    projects: 15,
    hackathons: 7,
    coffeeConsumed: 483,
    codeLines: "214K+"
  };

  return {
    teamMembers,
    stats
  };
}