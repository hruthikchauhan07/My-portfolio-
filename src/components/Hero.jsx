import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">

            {/* Central Intro */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-center z-10 relative"
            >
                <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12">
                    <span className="text-4xl sm:text-6xl md:text-8xl font-thin text-foreground/20 select-none">(</span>
                    <div className="flex flex-col items-center gap-6">
                        <h2 className="text-xs sm:text-sm md:text-base font-medium tracking-[0.3em] text-primary uppercase">Hello!</h2>
                        <p className="text-xl sm:text-2xl md:text-4xl font-light text-muted-foreground max-w-3xl leading-tight">
                            I'm <span className="text-foreground font-medium">Hruthik M</span>, a full-stack AI engineer. <br className="hidden sm:block" />
                            Welcome to my portfolio!
                        </p>
                    </div>
                    <span className="text-4xl sm:text-6xl md:text-8xl font-thin text-foreground/20 select-none">)</span>
                </div>
            </motion.div>

            {/* Scrolling Bottom Text */}
            <div className="absolute bottom-10 sm:bottom-20 left-0 right-0 w-full overflow-hidden whitespace-nowrap z-0 opacity-40 pointer-events-none">
                <div className="animate-scroll-text inline-block">
                    <span className="text-[6rem] sm:text-[8rem] md:text-[10rem] font-display font-bold text-transparent stroke-text px-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                        CREATIVE DEV — AI ENGINEER —
                    </span>
                    <span className="text-[6rem] sm:text-[8rem] md:text-[10rem] font-display font-bold text-transparent stroke-text px-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                        CREATIVE DEV — AI ENGINEER —
                    </span>
                </div>
                {/* Second copy for seamless loop */}
                <div className="animate-scroll-text inline-block">
                    <span className="text-[6rem] sm:text-[8rem] md:text-[10rem] font-display font-bold text-transparent stroke-text px-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                        CREATIVE DEV — AI ENGINEER —
                    </span>
                    <span className="text-[6rem] sm:text-[8rem] md:text-[10rem] font-display font-bold text-transparent stroke-text px-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                        CREATIVE DEV — AI ENGINEER —
                    </span>
                </div>
            </div>

            <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 2px #2563eb; /* Darker Blue (Tailwind blue-600) */
          opacity: 0.4; /* Increased visibility */
          color: transparent;
        }
        
        :global(.dark) .stroke-text {
          -webkit-text-stroke: 2px rgba(255, 255, 255, 0.3);
          opacity: 0.4;
        }
      `}</style>
        </section>
    );
};

export default Hero;
