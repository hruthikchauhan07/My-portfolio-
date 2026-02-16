import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-32 relative border-t border-border/10">
            <div className="container px-6 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <h2 className="text-xs font-mono tracking-widest text-muted-foreground uppercase sticky top-32">( About Me )</h2>
                    </div>

                    <div className="lg:col-span-8 flex flex-col gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="text-3xl md:text-5xl font-display font-light text-foreground leading-tight">
                                I'm a final-year engineering student with a deep focus on <span className="text-primary">Artificial Intelligence</span> and <span className="text-primary">Backend Architecture</span>.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-muted-foreground leading-relaxed text-lg">
                            <p>
                                My journey started with Generative AI, building intelligent agents that could understand context. Over time, I've expanded into building robust, high-load backend systems that power these AI applications.
                            </p>
                            <p>
                                I believe in the intersection of thoughtful design and powerful engineering. My goal is to build software that not only works flawlessly but feels intuitive and "alive".
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
