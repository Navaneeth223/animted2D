import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { timeline, stats } from '../data/timeline';

gsap.registerPlugin(ScrollTrigger);

const Scene5Journey = () => {
    const sceneRef = useRef(null);
    const pathRef = useRef(null);
    const milestonesRef = useRef([]);
    const statsRef = useRef([]);

    useEffect(() => {
        const scene = sceneRef.current;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: '+=200%',
                scrub: 1,
                pin: true,
            },
        });

        // Animate path drawing
        tl.fromTo(
            pathRef.current,
            { strokeDashoffset: 2000 },
            { strokeDashoffset: 0, duration: 0.5 }
        );

        // Animate milestones
        milestonesRef.current.forEach((milestone, index) => {
            tl.fromTo(
                milestone,
                {
                    scale: 0,
                    opacity: 0,
                },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.2,
                },
                index * 0.15 + 0.2
            );
        });

        // Animate stats
        statsRef.current.forEach((stat, index) => {
            tl.fromTo(
                stat,
                {
                    scale: 0,
                    y: 50,
                    opacity: 0,
                },
                {
                    scale: 1,
                    y: 0,
                    opacity: 1,
                    duration: 0.3,
                },
                1 + index * 0.1
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <section
            id="scene-5"
            ref={sceneRef}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a0033] via-space-dark to-space-navy"
            data-scene="journey"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-center mb-8 md:mb-12 text-glow">
                    The Journey
                </h2>
                <p className="text-lg md:text-xl text-center text-text-secondary mb-12 md:mb-16">
                    From student to creative technologist
                </p>

                {/* Timeline path */}
                <div className="relative mb-16 md:mb-20">
                    <svg
                        className="w-full h-64 md:h-96"
                        viewBox="0 0 1000 400"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        {/* Path line */}
                        <path
                            ref={pathRef}
                            d="M 50 350 Q 200 250, 350 300 T 650 200 T 950 100"
                            stroke="url(#gradient)"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray="2000"
                            strokeDashoffset="2000"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#6c63ff" />
                                <stop offset="50%" stopColor="#00f5d4" />
                                <stop offset="100%" stopColor="#ff006e" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Milestones */}
                    <div className="absolute inset-0">
                        {timeline.map((milestone, index) => {
                            const totalSteps = timeline.length;
                            const xPos = (index / (totalSteps - 1)) * 90 + 5;

                            // Calculate Y position along the curve
                            const t = index / (totalSteps - 1);
                            const yPos = 87.5 - Math.sin(t * Math.PI * 1.5) * 30;

                            return (
                                <div
                                    key={index}
                                    ref={(el) => (milestonesRef.current[index] = el)}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                                    style={{
                                        left: `${xPos}%`,
                                        top: `${yPos}%`,
                                    }}
                                >
                                    {/* Milestone node */}
                                    <div className="relative">
                                        <div
                                            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-electric-purple to-cyber-cyan flex items-center justify-center text-3xl md:text-4xl cursor-pointer transition-transform duration-300 group-hover:scale-125"
                                            style={{
                                                boxShadow: '0 0 30px rgba(108, 99, 255, 0.6)',
                                            }}
                                        >
                                            {milestone.icon}
                                        </div>

                                        {/* Info card */}
                                        <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-48 md:w-64 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                                            <div className="glass-effect p-4 rounded-xl">
                                                <div className="text-electric-purple font-bold text-sm mb-1">
                                                    {milestone.year}
                                                </div>
                                                <div className="font-semibold mb-1 text-sm md:text-base">
                                                    {milestone.title}
                                                </div>
                                                <div className="text-xs md:text-sm text-text-secondary">
                                                    {milestone.description}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Year label */}
                                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs md:text-sm font-semibold text-cyber-cyan whitespace-nowrap">
                                            {milestone.year}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
                    {Object.entries({
                        experience: { value: stats.experience, label: stats.experienceLabel },
                        clients: { value: stats.clients, label: stats.clientsLabel },
                        technologies: { value: stats.technologies, label: stats.technologiesLabel },
                    }).map(([key, stat], index) => (
                        <div
                            key={key}
                            ref={(el) => (statsRef.current[index] = el)}
                            className="glass-effect p-6 md:p-8 rounded-2xl text-center"
                        >
                            <div className="text-4xl md:text-6xl font-display font-bold text-glow mb-2">
                                {stat.value}
                            </div>
                            <div className="text-xs md:text-sm text-text-secondary">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(30)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-electric-purple rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5,
                            animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default Scene5Journey;
