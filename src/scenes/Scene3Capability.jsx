import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillsList, skills } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

const Scene3Capability = () => {
    const sceneRef = useRef(null);
    const networkRef = useRef(null);
    const [hoveredSkill, setHoveredSkill] = useState(null);

    useEffect(() => {
        const scene = sceneRef.current;
        const network = networkRef.current;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: '+=150%',
                scrub: 1,
                pin: true,
            },
        });

        // Rotate network
        tl.to(network, {
            rotateY: 360,
            rotateX: 20,
            duration: 1,
            ease: 'power2.inOut',
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    // Calculate positions for nodes in a circular layout by category
    const getNodePosition = (categoryIndex, itemIndex, totalInCategory) => {
        const categoryCount = Object.keys(skills).length;
        const categoryAngle = (categoryIndex / categoryCount) * Math.PI * 2;
        const categoryRadius = 35; // Percentage from center

        const itemAngle = (itemIndex / totalInCategory) * Math.PI * 0.5 - Math.PI * 0.25;
        const itemRadius = 15; // Sub-radius for items in category

        const x = 50 + Math.cos(categoryAngle) * categoryRadius + Math.cos(itemAngle) * itemRadius;
        const y = 50 + Math.sin(categoryAngle) * categoryRadius + Math.sin(itemAngle) * itemRadius;

        return { x, y };
    };

    return (
        <section
            id="scene-3"
            ref={sceneRef}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-space-navy via-space-blue to-space-dark"
            data-scene="capability"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-center mb-12 md:mb-16 text-glow">
                    Tech Ecosystem
                </h2>

                {/* Network visualization */}
                <div
                    ref={networkRef}
                    className="relative w-full aspect-square max-w-3xl mx-auto"
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {/* Connection lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        {Object.entries(skills).map(([categoryKey, category], catIndex) => {
                            const totalCategories = Object.keys(skills).length;
                            const myAngle = (catIndex / totalCategories) * Math.PI * 2;
                            const nextAngle = ((catIndex + 1) / totalCategories) * Math.PI * 2;

                            return (
                                <line
                                    key={categoryKey}
                                    x1={`${50 + Math.cos(myAngle) * 35}%`}
                                    y1={`${50 + Math.sin(myAngle) * 35}%`}
                                    x2={`${50 + Math.cos(nextAngle) * 35}%`}
                                    y2={`${50 + Math.sin(nextAngle) * 35}%`}
                                    stroke={category.color}
                                    strokeWidth="1"
                                    opacity="0.3"
                                />
                            );
                        })}
                    </svg>

                    {/* Skill nodes */}
                    {Object.entries(skills).map(([categoryKey, category], categoryIndex) => {
                        const categoryCount = Object.keys(skills).length;

                        return category.items.map((skill, itemIndex) => {
                            const pos = getNodePosition(
                                categoryIndex,
                                itemIndex,
                                category.items.length
                            );

                            return (
                                <div
                                    key={`${categoryKey}-${skill}`}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                                    style={{
                                        left: `${pos.x}%`,
                                        top: `${pos.y}%`,
                                    }}
                                    onMouseEnter={() => setHoveredSkill(skill)}
                                    onMouseLeave={() => setHoveredSkill(null)}
                                >
                                    <div
                                        className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xs md:text-sm font-semibold transition-all duration-300 group-hover:scale-125"
                                        style={{
                                            backgroundColor: category.color,
                                            boxShadow: `0 0 20px ${category.color}`,
                                        }}
                                    >
                                        {skill.substring(0, 2).toUpperCase()}
                                    </div>

                                    {/* Tooltip */}
                                    {hoveredSkill === skill && (
                                        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black/90 px-3 py-2 rounded-lg whitespace-nowrap text-sm z-10">
                                            <div className="font-semibold">{skill}</div>
                                            <div className="text-xs text-text-secondary">
                                                {category.name}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        });
                    })}

                    {/* Center hub */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-r from-electric-purple to-cyber-cyan flex items-center justify-center text-2xl md:text-4xl font-bold animate-glow">
                            NK
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scene3Capability;
