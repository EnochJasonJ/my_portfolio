import {
    Code,
    Database,
    Layout,
    Server,
    Brain,
    Rocket,
    Github,
    Linkedin,
    Mail,
    ExternalLink
} from 'lucide-react';

import { SiFlutter, SiReact, SiTailwindcss, SiDjango, SiPytorch, SiPostgresql } from "react-icons/si";

export const personalInfo = {
    name: "Enoch Jason J",
    role: "ML Intern & Full-Stack Developer",
    bio: "I'm a Computer Science student specializing in AI/ML and Full-Stack Development. Currently working as an ML Intern at Business Optima, building next-gen AI solutions.",
    email: "enochjason06@gmail.com", // Placeholder
    socials: {
        github: "https://github.com/enochjasonj",
        linkedin: "https://linkedin.com/in/enoch-jason-j",
        twitter: "https://twitter.com/enochjason"
    }
};

export const skills = [
    { name: "React", icon: SiReact, level: "Advanced" },
    { name: "TailwindCSS", icon: SiTailwindcss, level: "Advanced" },
    { name: "Django", icon: SiDjango, level: "Intermediate" },
    { name: "Flutter", icon: SiFlutter, level: "Intermediate" },
    { name: "Machine Learning", icon: SiPytorch, level: "Intermediate" },
    { name: "PostgreSQL", icon: SiPostgresql, level: "Intermediate" },
];

export const experience = [
    {
        id: 1,
        role: "ML Intern",
        company: "Business Optima (USA)",
        period: "Present",
        description: "Working on Generative AI solutions and full-stack integration. Developing scalable backend systems using Django and optimizing ML models for production."
    },
    {
        id: 2,
        role: "Freelance Developer",
        company: "Self-employed",
        period: "2023 - Present",
        description: "Built various full-stack applications for clients, focusing on responsive design and performance optimization."
    }
];

export const projects = [
    {
        id: 1,
        title: "AI Portfolio",
        description: "A modern portfolio website with 3D animations and glassmorphism design.",
        tech: ["React", "Three.js", "TailwindCSS"],
        github: "https://github.com/enochjasonj/portfolio",
        demo: "#"
    },
    {
        id: 2,
        title: "E-Commerce Platform",
        description: "Full-featured e-commerce site with cart, payment gateway, and admin dashboard.",
        tech: ["Django", "Vue.js", "PostgreSQL"],
        github: "https://github.com/EnochJasonJ/E-commerce",
        demo: "#"
    },
    {
        id: 3,
        title: "Smart Task Manager",
        description: "AI-powered task management app that prioritizes tasks based on deadlines and complexity.",
        tech: ["Vue.js", "Supabase", "GeminiAI"],
        github: "#https://github.com/EnochJasonJ/frontend-taskmanager",
        demo: "#"
    },
    {
        id: 4,
        title: "ChatGenius",
        description: "Real-time chat application with AI-powered suggestions and translation.",
        tech: ["React", "Socket.io", "GeminiAI API"],
        github: "https://github.com/EnochJasonJ/ChatBot",
        demo: "#"
    },
    {
        id: 5,
        title: "Metallisense",
        description: "AI-powered automation system for alloy correction in Industries",
        tech: ["OPC", "React", "Pytorch","MongoDB","Node.js"],
        github: "#",
        demo: "#"
    },
    {
        id: 6,
        title: "CryptoDash",
        description: "Real-time cryptocurrency dashboard with live price updates and market analysis.",
        tech: ["React", "Chart.js", "CoinGecko API"],
        github: "https://github.com/EnochJasonJ/Dashboard-for-Market-Place-Digital-Currencies",
        demo: "#"
    }
];
