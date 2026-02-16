import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const hobbies = [
    {
        id: 1,
        title: "Music Obsession",
        description: "Curating playlists and getting lost in rock anthems.",
        image: "/hobbies/music.png" // Music - updated to .png based on user file
    },
    {
        id: 2,
        title: "The Wanderer",
        description: "Chasing horizons and exploring new cultures.",
        image: "/hobbies/travel.jpg" // Wanderer
    },
    {
        id: 3,
        title: "Tech Enthusiast",
        description: "Always tinkering with the latest gadgets and code.",
        image: "/hobbies/tech.jpg" // Tech
    },
    {
        id: 4,
        title: "Cinema & Shows",
        description: "Appreciating storytelling through the lens of great directors.",
        image: "/hobbies/cinema.jpg" // Cinema
    },
    {
        id: 5,
        title: "Culinary Explorer",
        description: "Experimenting with flavors and creating delicious meals.",
        image: "/hobbies/cooking.jpg" // Cooking
    },
    {
        id: 6,
        title: "The Shutterbug",
        description: "Capturing moments and framing perspectives.",
        image: "/hobbies/photo.jpg" // Photography
    }
];

const Hobbies = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % hobbies.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % hobbies.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + hobbies.length) % hobbies.length);
    };

    const getSlideStyles = (index) => {
        const diff = (index - activeIndex + hobbies.length) % hobbies.length;

        // Center card
        if (diff === 0) {
            return {
                scale: 1,
                opacity: 1,
                zIndex: 10,
                x: 0,
                rotateY: 0,
                filter: 'brightness(1)'
            };
        }

        // Immediate next card
        if (diff === 1 || diff === - (hobbies.length - 1)) {
            return {
                scale: 0.85,
                opacity: 0.7,
                zIndex: 5,
                x: '60%',
                rotateY: -15, // Tilt inward
                filter: 'brightness(0.6)'
            };
        }

        // Immediate previous card
        if (diff === hobbies.length - 1 || diff === -1) {
            return {
                scale: 0.85,
                opacity: 0.7,
                zIndex: 5,
                x: '-60%',
                rotateY: 15, // Tilt inward
                filter: 'brightness(0.6)'
            };
        }

        // Hidden/Far cards
        return {
            scale: 0.5,
            opacity: 0,
            zIndex: 0,
            x: '0%',
            rotateY: 0,
            filter: 'brightness(0)'
        };
    };

    return (
        <section className="py-32 relative overflow-hidden bg-background">
            {/* Background Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full opacity-50" />
            </div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="mb-20 text-center">
                    <h2 className="text-xs font-mono tracking-widest text-muted-foreground uppercase mb-4">( Personal )</h2>
                    <p className="text-4xl md:text-5xl font-display text-foreground">
                        Beyond the <span className="text-primary">Code</span>
                    </p>
                </div>

                <div className="relative h-[400px] md:h-[500px] flex items-center justify-center perspective-1000">
                    <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
                        {hobbies.map((hobby, index) => {
                            const styles = getSlideStyles(index);
                            const isActive = index === activeIndex;

                            return (
                                <motion.div
                                    key={hobby.id}
                                    className="absolute top-0 w-[280px] md:w-[350px] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                                    initial={false}
                                    animate={styles}
                                    transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
                                    style={{
                                        transformStyle: 'preserve-3d',
                                    }}
                                >
                                    <img
                                        src={hobby.image}
                                        alt={hobby.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                                    <div className={`absolute bottom-0 left-0 right-0 p-6 text-center transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                                        <h3 className="text-2xl font-display font-bold text-white mb-2">{hobby.title}</h3>
                                        <p className="text-sm text-gray-300 font-medium leading-relaxed">{hobby.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Controls */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 md:left-10 z-20 p-3 rounded-full bg-background/50 backdrop-blur-md border border-border/10 text-foreground hover:bg-primary hover:text-white transition-all duration-300"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 md:right-10 z-20 p-3 rounded-full bg-background/50 backdrop-blur-md border border-border/10 text-foreground hover:bg-primary hover:text-white transition-all duration-300"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hobbies;
