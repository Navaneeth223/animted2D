import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const Scene4Worlds = () => {
    const sceneRef = useRef(null);
    const portalsRef = useRef([]);
    const [hoveredPortal, setHoveredPortal] = useState(null);

    useEffect(() => {
        const scene = sceneRef.current;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: '+=300%',
                scrub: 1,
                pin: true,
            },
        });

        // Animate through each portal
        portalsRef.current.forEach((portal, index) => {
            const delay = index * 0.4;

            tl.fromTo(
                portal,
                {
                    scale: 0.5,
                    opacity: 0,
                    rotateZ: 180,
                },
                {
                    scale: 1,
                    opacity: 1,
                    rotateZ: 0,
                    duration: 0.3,
                },
                delay
            ).to(
                portal,
                {
                    scale: 0.8,
                    opacity: 0.5,
                    duration: 0.2,
                },
                delay + 0.5
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const portalIcons = {
        gaming: '🎮',
        ecommerce: '🛍️',
        productivity: '📄',
        creative: '🎨',
        '3d': '🌐',
    };

    return (
        <section
            id="scene-4"
            ref={sceneRef}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-space-dark via-[#1a0033] to-space-dark"
            data-scene="worlds"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-center mb-8 md:mb-12 gradient-text">
                    Project Portals
                </h2>
                <p className="text-lg md:text-2xl text-center text-text-secondary mb-12 md:mb-16 max-w-3xl mx-auto">
                    Step through these portals to explore different universes I've created
                </p>

                {/* Project portals grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl w-full">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            ref={(el) => (portalsRef.current[index] = el)}
                            className="group relative perspective-1000"
                            onMouseEnter={() => setHoveredPortal(project.id)}
                            onMouseLeave={() => setHoveredPortal(null)}
                            onClick={() => window.open(project.link, '_blank')}
                        >
                            {/* Portal card */}
                            <div
                                className="relative aspect-square rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105"
                                style={{
                                    background: `linear-gradient(135deg, ${project.color}15 0%, ${project.color}35 100%)`,
                                    boxShadow: `0 0 60px ${project.color}50, 0 20px 60px rgba(0,0,0,0.4)`,
                                    border: `2px solid ${project.color}60`,
                                }}
                            >
                                {/* Animated gradient border */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div
                                        className="absolute inset-0 rounded-3xl animate-spin"
                                        style={{
                                            background: `conic-gradient(from 0deg, ${project.color}, transparent 60%, ${project.color})`,
                                            animationDuration: '3s',
                                            filter: 'blur(25px)',
                                        }}
                                    />
                                </div>

                                {/* Inner content */}
                                <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 backdrop-blur-sm">
                                    {/* Icon */}
                                    <div className="text-7xl md:text-8xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                                        {portalIcons[project.portalType] || '✨'}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl md:text-3xl font-display font-bold text-center mb-3 text-glow">
                                        {project.title}
                                    </h3>

                                    {/* Subtitle */}
                                    <p className="text-sm md:text-base text-text-secondary text-center mb-4">
                                        {project.subtitle}
                                    </p>

                                    {/* Tech Stack Pills */}
                                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                                        {project.tech.slice(0, 3).map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-3 py-1 rounded-full text-xs font-mono"
                                                style={{
                                                    backgroundColor: `${project.color}30`,
                                                    border: `1px solid ${project.color}70`,
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Particles inside portal */}
                                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                                        {[...Array(8)].map((_, i) => (
                                            <div
                                                key={i}
                                                className="absolute w-2 h-2 rounded-full"
                                                style={{
                                                    backgroundColor: project.color,
                                                    left: `${Math.random() * 100}%`,
                                                    top: `${Math.random() * 100}%`,
                                                    opacity: 0.5,
                                                    animation: `float ${3 + Math.random() * 3}s ease-in-out infinite`,
                                                    animationDelay: `${Math.random() * 2}s`,
                                                }}
                                            />
                                        ))}
                                    </div>

                                    {/* Hover overlay */}
                                    {hoveredPortal === project.id && (
                                        <div className="absolute inset-0 bg-black/75 backdrop-blur-md flex flex-col items-center justify-center p-6 rounded-3xl animate-fade-in">
                                            <p className="text-center text-base md:text-lg mb-6 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <button
                                                className="px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-110"
                                                style={{
                                                    backgroundColor: project.color,
                                                    boxShadow: `0 0 30px ${project.color}90`,
                                                }}
                                            >
                                                Enter Project →
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Background stars */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5 + 0.3,
                            animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default Scene4Worlds;
