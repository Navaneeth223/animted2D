import { useEffect, useState } from 'react';

const LoadingScreen = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'black',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            width: '100vw',
            height: '100vh',
            overflow: 'hidden'
        }}>
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e27] via-[#1a0033] to-[#0a0e27] opacity-90" />

            {/* Glowing orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-purple/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-cyan/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Main content - centered */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
                {/* Large animated logo */}
                <div className="mb-12 flex justify-center items-center">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        {/* Outer ring */}
                        <div className="absolute inset-0 rounded-full border-4 border-electric-purple/30 animate-spin" style={{ animationDuration: '3s' }} />

                        {/* Inner logo */}
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-electric-purple via-cyber-cyan to-hot-pink flex items-center justify-center text-5xl font-bold shadow-2xl">
                            NK
                        </div>

                        {/* Orbiting particles */}
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-white"
                                style={{
                                    animation: `orbit ${3 + i * 0.5}s linear infinite`,
                                    animationDelay: `${i * 0.4}s`,
                                    opacity: 0.8,
                                    marginLeft: '-1px',
                                    marginTop: '-1px'
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Loading text */}
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-3 bg-gradient-to-r from-electric-purple via-cyan-400 to-hot-pink bg-clip-text text-transparent px-4">
                    Loading Experience
                </h2>
                <p className="text-text-secondary text-lg mb-8 px-4">
                    Preparing your journey...
                </p>

                {/* Progress bar */}
                <div className="w-96 max-w-[80vw] px-4">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/20 w-full">
                        <div
                            className="h-full bg-gradient-to-r from-electric-purple via-cyber-cyan to-hot-pink transition-all duration-300 ease-out relative"
                            style={{ width: `${progress}%` }}
                        >
                            {/* Shimmer effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        </div>
                    </div>

                    {/* Progress percentage */}
                    <div className="mt-4 text-2xl font-mono font-bold text-cyber-cyan">
                        {progress}%
                    </div>
                </div>
            </div>

            {/* Particle background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5 + 0.2,
                            animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 2}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default LoadingScreen;
