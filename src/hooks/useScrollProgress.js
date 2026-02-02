import { useState, useEffect } from 'react';

export const useScrollProgress = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(Math.min(100, Math.max(0, progress)));
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial calculation

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return scrollProgress;
};

export const useScrollToScene = () => {
    const scrollToScene = (sceneId) => {
        const element = document.getElementById(sceneId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return scrollToScene;
};
