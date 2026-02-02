import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../data/personalInfo';

gsap.registerPlugin(ScrollTrigger);

const Scene6Contact = () => {
    const sceneRef = useRef(null);
    const headlineRef = useRef(null);
    const contactItemsRef = useRef([]);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const scene = sceneRef.current;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: '+=100%',
                scrub: 1,
                pin: true,
            },
        });

        // Fade in headline
        tl.fromTo(
            headlineRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.4 }
        );

        // Stagger contact items
        contactItemsRef.current.forEach((item, index) => {
            tl.fromTo(
                item,
                { opacity: 0, y: 30, scale: 0.8 },
                { opacity: 1, y: 0, scale: 1, duration: 0.2 },
                0.4 + index * 0.1
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const contactLinks = [
        {
            icon: '📧',
            label: 'Email',
            value: personalInfo.email,
            action: () => copyToClipboard(personalInfo.email),
            color: '#6c63ff',
        },
        {
            icon: '📱',
            label: 'Phone',
            value: personalInfo.phone,
            action: () => copyToClipboard(personalInfo.phone),
            color: '#00f5d4',
        },
        {
            icon: '💼',
            label: 'Portfolio',
            value: 'View Work',
            action: () => window.open(personalInfo.links.portfolio, '_blank'),
            color: '#ff006e',
        },
        {
            icon: '🔗',
            label: 'GitHub',
            value: '@navaneethkv',
            action: () => window.open(personalInfo.links.github, '_blank'),
            color: '#ffd93d',
        },
        {
            icon: '💻',
            label: 'LeetCode',
            value: 'Profile',
            action: () => window.open(personalInfo.links.leetcode, '_blank'),
            color: '#a8e6cf',
        },
    ];

    return (
        <section
            id="scene-6"
            ref={sceneRef}
            className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-space-dark via-space-navy to-space-dark"
            data-scene="contact"
        >
            <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
                {/* Headline */}
                <h2
                    ref={headlineRef}
                    className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 md:mb-8 text-glow leading-tight"
                >
                    Let's build something
                    <br />
                    <span className="text-electric-purple">meaningful together</span>
                </h2>

                <p className="text-lg md:text-xl text-text-secondary mb-12 md:mb-16 max-w-2xl mx-auto">
                    Whether it's a web experience, a game, or an innovative idea —
                    I'm always excited to collaborate on creative projects
                </p>

                {/* Contact options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
                    {contactLinks.map((link, index) => (
                        <button
                            key={index}
                            ref={(el) => (contactItemsRef.current[index] = el)}
                            onClick={link.action}
                            className="glass-effect p-6 md:p-8 rounded-2xl hover:scale-105 transition-all duration-300 group cursor-pointer"
                            style={{
                                boxShadow: `0 0 20px ${link.color}40`,
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = `0 0 40px ${link.color}`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = `0 0 20px ${link.color}40`;
                            }}
                        >
                            <div
                                className="text-4xl md:text-5xl mb-3 md:mb-4"
                                style={{ filter: 'drop-shadow(0 0 10px currentColor)' }}
                            >
                                {link.icon}
                            </div>
                            <div className="font-semibold text-sm md:text-base mb-1">
                                {link.label}
                            </div>
                            <div className="text-xs md:text-sm text-text-secondary group-hover:text-white transition-colors">
                                {link.value}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Clipboard notification */}
                {copied && (
                    <div className="fixed top-8 left-1/2 -translate-x-1/2 glass-effect px-6 py-3 rounded-full text-sm font-semibold z-50 animate-fade-in">
                        ✓ Copied to clipboard!
                    </div>
                )}

                {/* Location */}
                <div
                    ref={(el) => (contactItemsRef.current[contactLinks.length] = el)}
                    className="flex items-center justify-center gap-2 text-text-secondary text-sm md:text-base"
                >
                    <span>📍</span>
                    <span>{personalInfo.location}</span>
                </div>

                {/* Footer */}
                <div className="mt-16 md:mt-20 text-xs md:text-sm text-text-secondary/60">
                    <p>© 2026 {personalInfo.name}. Crafted with code & creativity.</p>
                </div>
            </div>

            {/* Ambient particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(40)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: `${Math.random() * 3 + 1}px`,
                            height: `${Math.random() * 3 + 1}px`,
                            backgroundColor: ['#6c63ff', '#00f5d4', '#ff006e'][Math.floor(Math.random() * 3)],
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.4,
                            animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>

            {/* Gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-electric-purple/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyber-cyan/20 rounded-full blur-3xl" />
        </section>
    );
};

export default Scene6Contact;
