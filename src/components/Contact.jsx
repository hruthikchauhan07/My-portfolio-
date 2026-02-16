import React from 'react';
import { Button } from './ui/button';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const Contact = () => {
    return (
        <footer id="contact" className="py-12 relative border-t border-border/10 bg-background transition-colors duration-300">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-10">

                    <div className="max-w-2xl">
                        <h2 className="text-6xl md:text-8xl font-display font-bold text-foreground mb-8 tracking-tight">
                            LET'S WORK <br />
                            <span className="text-muted-foreground">TOGETHER</span>
                        </h2>
                        <p className="text-xl text-muted-foreground mb-12 max-w-lg">
                            Have a project in mind or just want to chat about AI? I'm always open to new opportunities and collaborations.
                        </p>
                        <div className="flex gap-6">
                            <a
                                href="mailto:hruthikmnaik07@gmail.com"
                                className="px-8 py-4 rounded-full bg-foreground text-background font-medium hover:bg-foreground/80 transition-colors flex items-center gap-2"
                            >
                                Send an Email <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-8 min-w-[300px]">
                        <div className="border-t border-border/10 pt-8">
                            <h4 className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">Socials</h4>
                            <div className="flex flex-col gap-4">
                                <a href="https://github.com/hruthikchauhan07" target="_blank" className="flex items-center justify-between text-foreground hover:text-primary transition-colors text-xl font-display">
                                    Github <ArrowUpRight size={18} />
                                </a>
                                <a href="https://www.linkedin.com/in/hruthik-chauhan-0710j04" target="_blank" className="flex items-center justify-between text-foreground hover:text-primary transition-colors text-xl font-display">
                                    LinkedIn <ArrowUpRight size={18} />
                                </a>
                            </div>
                        </div>

                        <div className="border-t border-border/10 pt-8">
                            <h4 className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">Resume</h4>
                            <a href="https://drive.google.com/file/d/194l4IjX9KwHK2H9cHXDnHeT9Uuf2Euh1/view?usp=sharing" target="_blank" className="flex items-center justify-between text-foreground hover:text-primary transition-colors text-xl font-display">
                                View <ArrowUpRight size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-border/10 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                    <p>© 2026 Hruthik M. All rights reserved.</p>
                    <p>Designed & Built with ❤️</p>
                </div>
            </div>
        </footer>
    );
};

export default Contact;
