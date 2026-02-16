import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

const skills = [
    // AI & GenAI
    { name: "Agentic AI", category: "GenAI" },
    { name: "RAG", category: "GenAI" },
    { name: "LangChain", category: "AI Framework" },
    { name: "OpenAI API", category: "LLM" },
    { name: "YOLO / CV", category: "Vision" },
    // Backend
    { name: "Python", category: "Core" },
    { name: "FastAPI", category: "Backend" },
    { name: "System Design", category: "Architecture" },
    { name: "AsyncIO", category: "Performance" },
    { name: "C++", category: "Backend" },
    // Cloud & Infra
    { name: "AWS", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "Redis", category: "Cache" },
    { name: "Vector DBs", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    // Tools
    { name: "Linux", category: "OS" },
    { name: "CI/CD", category: "DevOps" },
    { name: "Git", category: "VCS" }
];

const SkillCard = ({ skill }) => {
    const ref = useRef(null);

    // Mouse position state
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring animation for tilt
    const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

    // Transform mouse position to rotation
    const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });
    const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });

    const handleMouseMove = (e) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(mouseX);
        y.set(mouseY);

        rotateX.set(yPct * -20); // Tilt X
        rotateY.set(xPct * 20);  // Tilt Y
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        rotateX.set(0);
        rotateY.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            // Reduced aspect ratio and size feeling
            className="relative group w-full aspect-[4/3] rounded-xl bg-card border border-border/10 overflow-hidden cursor-pointer"
        >
            {/* Liquid Gradient Overlay */}
            <motion.div
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                          250px circle at ${xSpring}px ${ySpring}px,
                          var(--primary),
                          transparent 80%
                        )
                    `,
                    opacity: 0.15,
                }}
                className="absolute inset-0 z-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
            />

            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

            <div className="relative z-10 h-full flex flex-col items-center justify-center p-4 text-center transform transition-transform duration-300 group-hover:scale-110" style={{ transform: "translateZ(20px)" }}>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-1 group-hover:translate-y-0">
                    {skill.category}
                </span>
                <h3 className="text-lg md:text-xl font-display font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                    {skill.name}
                </h3>
            </div>
        </motion.div>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="py-32 relative border-t border-border/10 bg-background transition-colors duration-300">
            <div className="container px-6 mx-auto">
                <div className="mb-20">
                    <h2 className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">( Capabilities )</h2>
                    <p className="text-4xl md:text-5xl font-display text-foreground max-w-2xl">
                        Technologies I use to build <span className="text-primary">seamless</span> digital experiences.
                    </p>
                </div>

                {/* Compact Grid: 3 cols on mobile, 4 on tablet, 6 on desktop */}
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {skills.map((skill, index) => (
                        <SkillCard key={index} skill={skill} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
