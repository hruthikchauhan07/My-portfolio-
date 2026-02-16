import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const projects = [
    {
        id: 1,
        title: "Jnanetra (VisioNavi)",
        category: "Computer Vision / Android",
        description: "Real-time Computer Vision pipeline using YOLO models for object detection, optimized for edge devices.",
        tags: ["Kotlin", "TensorFlow Lite", "YOLOv5", "CameraX"],
        github: "https://github.com/hruthikchauhan07/VisioNavi-Android-App.git",
        demo: null,
        image: "/projects/visionavi.png", // Code/Mobile Dev
        year: "2024"
    },
    {
        id: 2,
        title: "High-Load Booking Service",
        category: "Backend Engineering",
        description: "High-concurrency booking engine handling 1,000+ req/sec using Distributed Locks and Rate Limiting.",
        tags: ["FastAPI", "Redis", "Docker", "PostgreSQL"],
        github: "https://github.com/hruthikchauhan07/async-booking-service.git",
        demo: "https://async-booking-service-ct8tn7dmwuaeyiim9wpbqd.streamlit.app/",
        image: "/projects/highload.png", // Server/Data
        year: "2024"
    },
    {
        id: 3,
        title: "Sign Language Audio Translator",
        category: "AI / Accessibility",
        description: "Accessibility tool converting live audio streams into synchronized visual sign language outputs.",
        tags: ["Python", "NLP", "Speech Recognition", "Tkinter"],
        github: "https://github.com/hruthikchauhan07/ISLAT-Indian-Sign-Language-Audio-To-Visual-Translator.git",
        demo: null,
        image: "/projects/islat.png", // Communication/AI
        year: "2023"
    },
    {
        id: 4,
        title: "Autonomous Data Validation Agents",
        category: "GenAI / Agentic Workflow",
        description: "Architected a pipeline using AI Agents to autonomously clean and validate 10k+ data points, reducing manual effort by 90%.",
        tags: ["Python", "LLM Agents", "GenAI", "Human-in-the-loop"],
        github: "https://github.com/hruthikchauhan07/-An-Autonomous-Data-Enrichment-Pipeline.git",
        demo: null,
        image: "/projects/data-pipeline.jpg", // Abstract AI/Data
        year: "2024"
    }
];

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-border/10 py-16"
        >
            <div className="lg:col-span-1 text-muted-foreground font-mono text-sm hidden lg:block">
                0{index + 1}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <span className="text-primary tracking-widest text-xs uppercase font-medium">{project.category}</span>
                    <h3 className="text-4xl md:text-5xl font-display font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                        {project.title}
                    </h3>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 rounded-full border border-border/10 text-xs text-muted-foreground bg-secondary/50">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex gap-6 mt-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-0.5">
                        <Github size={18} /> Source Code
                    </a>
                    {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-0.5">
                            <ExternalLink size={18} /> Live Demo
                        </a>
                    )}
                </div>
            </div>

            <div className="lg:col-span-6 relative aspect-video overflow-hidden rounded-xl bg-card border border-border/10 group-hover:border-primary/20 transition-colors">
                {/* Liquid Glass Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>

                {/* Using abstract gradients if images fail, but ideally real screenshots */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 mix-blend-overlay z-10" />
                <img
                    src={project.image}
                    alt={project.title}
                    className="relative z-20 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                />
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-32 relative">
            <div className="container px-6 mx-auto">
                <div className="mb-20">
                    <h2 className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">( Selected Works )</h2>
                    <p className="text-4xl md:text-5xl font-display text-foreground max-w-2xl">
                        Recent projects focusing on <span className="text-primary">Agentic workflows</span> and <span className="text-primary">Scalable Systems</span>.
                    </p>
                </div>

                <div className="flex flex-col">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
