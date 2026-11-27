export type Project = {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    image?: string;
    github?: string;
    liveUrl?: string;
    featured: boolean;
};


export const projects: Project[] = [
    {
      id: "collab",
      title: "Collab",
      description: "A real-time collaboration platform.",
      technologies: ["React", "Django", "WebSockets"],
      featured: true,
      github: "https://github.com/Gr8-blip/Collab",
    },
    {
      id: "taskvo",
      title: "TaskVO",
      description: "An AI-powered productivity assistant",
      technologies: ["React", "Django", "Tailwind CSS"],
      featured: false,
    },
    {
      id: "summer-camp",
      title: "Summer Camp 2026",
      description: "A Django-powered platform built for a summer camp initiative",
      technologies: ["React", "Django", "DRF"],
      featured: false,
    },
  ];