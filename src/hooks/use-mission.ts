import { useState } from 'react';

interface MissionValue {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function useMission() {
  const [missionStatement, setMissionStatement] = useState(
    "Our mission is to create innovative and accessible digital solutions that solve real-world problems."
  );
  
  const [values, setValues] = useState<MissionValue[]>([
    // You can populate with your mission values
    // Example:
    {
      title: "Innovation",
      description: "We push the boundaries of what's possible with code.",
      icon: "⚡"
    },
    {
      title: "Collaboration",
      description: "We believe great ideas come from diverse perspectives.",
      icon: "🤝"
    },
    {
      title: "Excellence",
      description: "We strive for quality in every line of code we write.",
      icon: "✨"
    }
  ]);

  return {
    missionStatement,
    values
  };
}