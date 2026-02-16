import React from 'react';

const phases = [
    {
        id: 1,
        step: "01",
        title: "Planning",
        description: "Deep research and strategic architecture."
    },
    {
        id: 2,
        step: "02",
        title: "Development",
        description: "Clean, scalable, and efficient code."
    },
    {
        id: 3,
        step: "03",
        title: "Deployment",
        description: "Rigorous testing and seamless launch."
    }
];

const Approach = () => {
    return (
        <section id="approach" className="py-24 border-t border-border/10 relative">
            <div className="container px-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {phases.map((phase) => (
                        <div key={phase.id} className="group p-8 border border-border/10 hover:border-primary/30 hover:bg-secondary/50 transition-all duration-500 rounded-xl relative overflow-hidden">
                            <h3 className="text-6xl font-display font-bold text-foreground/5 group-hover:text-primary/10 transition-colors absolute top-4 right-8 select-none">
                                {phase.step}
                            </h3>

                            <div className="relative z-10 pt-12">
                                <h4 className="text-2xl font-display font-medium text-foreground mb-2">{phase.title}</h4>
                                <p className="text-muted-foreground">{phase.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Approach;
