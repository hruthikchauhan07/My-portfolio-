import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const experienceData = [
    {
        type: 'work',
        role: "Student Chapter Coordinator",
        company: "Varsity Circle",
        period: "Oct 2023 – 2026",
        location: "Tumkur, India",
        description: [
            "Led technical execution for large-scale events (350+ users), managing real-time logistics and problem-solving.",
            "Operated with a 'startup mindset,' handling everything from resource planning to stakeholder communication."
        ]
    },
    {
        type: 'work',
        role: "AI/ML Intern",
        company: "Internship Studio Remote",
        period: "July 2024 – Sept 2024",
        location: "Remote",
        description: [
            "Engineered backend services using Python, optimizing data processing logic for high-volume datasets.",
            "Collaborated with senior engineers to refine architecture, ensuring scalability for downstream AI models.",
            "Took ownership of data validation modules, implementing automated checks that improved reliability by 20%."
        ]
    },
    {
        type: 'education',
        role: "B.E. in Information Science",
        company: "Sri Siddhartha Institute of Technology",
        period: "2022 – 2026",
        location: "Tumkur, India",
        description: [
            "Current Semester: 8th",
            "CGPA: 7.5"
        ]
    }
];

const TimelineItem = ({ item, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative pl-8 md:pl-0"
        >
            {/* Timeline Line & Dot (Desktop: Center, Mobile: Left) */}
            <div className="md:hidden absolute left-2 top-0 bottom-0 w-px bg-border/50"></div>

            <div className="md:grid md:grid-cols-12 md:gap-8 items-start relative group">

                {/* Date Side (Desktop Left) */}
                <div className="hidden md:block md:col-span-5 text-right pt-1 pr-8">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/10 text-xs font-mono text-muted-foreground group-hover:text-primary group-hover:border-primary/20 transition-colors">
                        <Calendar size={12} />
                        {item.period}
                    </span>
                </div>

                {/* Center Icon */}
                <div className="absolute left-[-5px] md:left-1/2 md:ml-[-13px] top-1 z-10">
                    <div className="w-8 h-8 rounded-full bg-background border border-border/10 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300">
                        {item.type === 'work' ? (
                            <Briefcase size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                        ) : (
                            <GraduationCap size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                        )}
                    </div>
                </div>

                {/* Content Side (Desktop Right) */}
                <div className="md:col-span-12 md:pl-8 md:ml-[50%]">
                    <div className="relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/10 hover:border-primary/20 hover:bg-card/80 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">

                        {/* Mobile Date */}
                        <div className="md:hidden mb-4">
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/10 text-xs font-mono text-muted-foreground">
                                <Calendar size={12} />
                                {item.period}
                            </span>
                        </div>

                        <h3 className="text-xl font-display font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                            {item.role}
                        </h3>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 font-mono">
                            <span>{item.company}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                <MapPin size={12} />
                                {item.location}
                            </span>
                        </div>

                        <ul className="space-y-2">
                            {item.description.map((desc, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground/80 leading-relaxed">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                                    <span>{desc}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Experience = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="experience" className="py-32 relative border-t border-border/10" ref={containerRef}>
            <div className="container px-6 mx-auto">
                <div className="mb-20 text-center">
                    <h2 className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">( Journey )</h2>
                    <p className="text-4xl md:text-5xl font-display text-foreground">
                        Experience & <span className="text-primary">Education</span>
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto space-y-12">
                    {/* Central Line (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border/20 -ml-px">
                        <motion.div
                            style={{ height }}
                            className="w-full bg-gradient-to-b from-primary via-primary/50 to-transparent origin-top"
                        />
                    </div>

                    {experienceData.map((item, index) => (
                        <TimelineItem key={index} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
