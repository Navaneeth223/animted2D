import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Scene1Awakening = () => {
    const sectionRef = useRef(null);
    const cursorRef = useRef(null);
    const codeRef = useRef(null);
    const portalRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const cursor = cursorRef.current;
        const code = codeRef.current;
        const portal = portalRef.current;

        // Blinking cursor animation
        gsap.to(cursor, {
            opacity: 0,
            duration: 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
        });

        // Main scroll-triggered timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: '+=100%',
                scrub: 1,
                pin: true,
            },
        });

        // Sequence: cursor -> code -> portal expansion
        tl.to(cursor, { opacity: 0, duration: 0.15 })
            .to(code, { opacity: 1, scale: 1, duration: 0.2 }, '+=0.05')
            .to(code, { y: -50, opacity: 0.7, duration: 0.2 })
            .to(portal, { opacity: 1, scale: 1, duration: 0.3 }, '-=0.1')
            .to(portal, { scale: 3, duration: 0.3 })
            .to(portal, { scale: 12, opacity: 0, duration: 0.4 })
            .to(section, { opacity: 0, duration: 0.2 });

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
            id="scene1"
        >
            {/* Radial gradient background */}
            <div className="absolute inset-0 bg-gradient-radial from-[#1a0033] via-[#0a0e27] to-black" />

            {/* Blinking cursor - larger and more visible */}
            <div
                ref={cursorRef}
                className="text-8xl md:text-9xl font-mono text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]"
            >
                |
            </div>

            {/* Code text - larger */}
            <div
                ref={codeRef}
                className="absolute text-2xl md:text-4xl font-mono text-cyber-cyan opacity-0 scale-90"
                style={{
                    textShadow: '0 0 20px rgba(0, 245, 212, 0.8), 0 0 40px rgba(0, 245, 212, 0.4)',
                }}
            >
                const developer = new Creator();
            </div>

            {/* Portal - more dramatic */}
            <div
                ref={portalRef}
                className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full opacity-0 scale-0"
                style={{
                    background: 'radial-gradient(circle, rgba(108, 99, 255, 0.8) 0%, rgba(0, 245, 212, 0.6) 50%, rgba(255, 0, 110, 0.4) 100%)',
                    filter: 'blur(40px)',
                    boxShadow: '0 0 100px 50px rgba(108, 99, 255, 0.5), 0 0 200px 100px rgba(0, 245, 212, 0.3)',
                }}
            />

            {/* Particle background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(100)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5 + 0.1,
                            animation: `twinkle ${1 + Math.random() * 3}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>

        </section>
    );
};

export default Scene1Awakening;
