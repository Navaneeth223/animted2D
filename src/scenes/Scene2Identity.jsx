import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Scene2Identity = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const cardsRef = useRef([]);

    const journeyCards = [
        { text: 'Started coding with a curiosity that never stopped growing', icon: '🌱' },
        { text: 'Built first game in Unity, fell in love with interactive experiences', icon: '🎮' },
        { text: 'Discovered the magic of React & Three.js', icon: '⚡' },
        { text: 'Freelanced for diverse clients, improving digital presence by 30%+', icon: '🚀' },
        { text: 'Graduated 2021 with BSc Computer Science', icon: '🎓' },
        { text: 'Now crafting award-level web experiences', icon: '✨' },
    ];

    useEffect(() => {
        const section = sectionRef.current;
        const title = titleRef.current;
        const subtitle = subtitleRef.current;

        // Create timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: '+=100%',
                scrub: 1,
                pin: true,
            },
        });

        // Animate title entrance
        tl.fromTo(
            title,
            { opacity: 0, y: 100, scale: 0.8 },
            { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'expo.out' }
        );

        // Animate subtitle
        tl.fromTo(
            subtitle,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.2 },
            '-=0.1'
        );

        // Animate cards with stagger - each from alternating sides
        cardsRef.current.forEach((card, index) => {
            const fromLeft = index % 2 === 0;
            tl.fromTo(
                card,
                {
                    opacity: 0,
                    x: fromLeft ? -300 : 300,
                    y: 50,
                    rotateY: fromLeft ? -25 : 25,
                    scale: 0.8,
                },
                {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotateY: 0,
                    scale: 1,
                    duration: 0.4,
                    ease: 'power3.out',
                },
                index * 0.15
            );
        });

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-[#0a0e27] via-[#16213e] to-[#0a0e27]"
            id="scene2"
        >
            {/* Animated background grid */}
            <div className="absolute inset-0 opacity-20">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(108, 99, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(108, 99, 255, 0.1) 1px, transparent 1px)',
                        backgroundSize: '100px 100px',
                    }}
                />
            </div>

            {/* Glowing orbs in background */}
            <div className="absolute top-20 left-20 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyber-cyan/20 rounded-full blur-3xl" />

            {/* Main content */}
            <div className="relative z-10 flex flex-col items-center justify-start pt-16 md:pt-24 h-full px-6">
                {/* Title */}
                <h1
                    ref={titleRef}
                    className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-4 text-center"
                    style={{
                        background: 'linear-gradient(135deg, #6c63ff 0%, #00f5d4 50%, #ff006e 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        textShadow: '0 0 80px rgba(108, 99, 255, 0.5)',
                    }}
                >
                    NAVANEETH KV
                </h1>

                {/* Subtitle */}
                <p
                    ref={subtitleRef}
                    className="text-xl md:text-3xl font-display text-text-secondary mb-12 md:mb-16"
                >
                    Full Stack Creative Developer
                </p>

                {/* Journey cards in grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full px-4">
                    {journeyCards.map((card, index) => (
                        <div
                            key={index}
                            ref={(el) => (cardsRef.current[index] = el)}
                            className="group relative perspective-1000"
                        >
                            <div
                                className="relative p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-electric-purple/50 cursor-pointer"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                                    transformStyle: 'preserve-3d',
                                }}
                            >
                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-electric-purple/0 to-cyber-cyan/0 group-hover:from-electric-purple/10 group-hover:to-cyber-cyan/10 transition-all duration-500" />

                                {/* Icon */}
                                <div className="text-5xl mb-4">{card.icon}</div>

                                {/* Text */}
                                <p className="text-text-primary text-base md:text-lg leading-relaxed relative z-10">
                                    {card.text}
                                </p>

                                {/* Decorative corner accent */}
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-electric-purple/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-white/30 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 5}s`,
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default Scene2Identity;
