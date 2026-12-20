import { Code2, Terminal, Database, Layers3, Trophy, Github } from "lucide-react";
export const profileLinks = {
  linkedin: "https://www.linkedin.com/in/rahul-gajabhinkar-b81918262/",
  email: "rahulgajabhinkar19@gmail.com",
  resume: "YOUR_RESUME_URL",
  github:"https://github.com/RahulGajabhinkar"
};

export const projects = [
  {
    number: "01",
    name: "Gosh",
    type: "PERSONAL PROJECT",
    description:
      "A meat-commerce application I'm building with a focus on product browsing, user authentication, cart management and the customer ordering flow.",
    stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma"],
    visual: "gosh",
    link: "https://github.com/RahulGajabhinkar",
    linkText: "View GitHub",
  },
  {
    number: "02",
    name: "Millionmaker",
    type: "PROFESSIONAL EXPERIENCE · KOGNITOKUBE",
    description:
      "Worked on a survey platform, building React interfaces and NestJS APIs. My work included FAQ management, access control and application-level business rules.",
    stack: ["React", "NestJS", "TypeScript", "PostgreSQL", "Redis", "Casbin"],
    visual: "million",
    link: profileLinks.linkedin,
    linkText: "Discuss project",
  },
  {
    number: "03",
    name: "AsknLearn",
    type: "PROFESSIONAL EXPERIENCE · KOGNITOKUBE",
    description:
      "Contributed to a learning platform with a React and Vite frontend, a FastAPI backend and Keycloak-based authentication and role management.",
    stack: ["React", "Vite", "Python", "FastAPI", "Keycloak"],
    visual: "learn",
    link: profileLinks.linkedin,
    linkText: "Discuss project",
  },
];

export const skills = [
  {
    icon: Code2,
    title: "Frontend",
    items: "React.js · JavaScript · TypeScript · Redux Toolkit · Tailwind CSS · HTML · CSS",
  },
  {
    icon: Terminal,
    title: "Backend",
    items: "NestJS · Node.js · Python · FastAPI · REST APIs · JWT",
  },
  {
    icon: Database,
    title: "Databases",
    items: "PostgreSQL · MongoDB · Redis · Prisma ORM",
  },
  {
    icon: Layers3,
    title: "Tools & Concepts",
    items: "Docker · Git · GitHub · AWS SNS / SES · Casbin · RBAC · ABAC",
  },
];

export const socialProfiles = [
    {
        title: "Leetcode",
        icon: Code2, 
        label: "PROBLEM SOLVING", 
        link :"https://leetcode.com/u/Rahul_3334/", 
        highlights: "300+ problems solved", 
        note: "Peak rating: 1672",

    }, 
    {
        title: "Codechef",
        icon: Trophy, 
        label: "COMPETITIVE PROGRAMMING", 
        link :"https://www.codechef.com/users/g_rahul", 
        highlights: "2★", 
        note: "Peak rating: 1589",
    },
    {
        title: "Github",
        icon: Github, 
        label: "CODE & PROJECTS", 
        link :"https://github.com/RahulGajabhinkar", 
        highlights: "RahulGajabhinkar", 
        note: "Repositories and projects",
    }
]