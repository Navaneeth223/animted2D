import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene1Awakening from './scenes/Scene1Awakening';
import Scene2Identity from './scenes/Scene2Identity';
import Scene3Capability from './scenes/Scene3Capability';
import Scene4Worlds from './scenes/Scene4Worlds';
import Scene5Journey from './scenes/Scene5Journey';
import Scene6Contact from './scenes/Scene6Contact';
import LoadingScreen from './components/LoadingScreen';
import { useScrollProgress } from './hooks/useScrollProgress';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      // Smooth scroll using Lenis would go here
      // For now, using native smooth scroll
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }, [loading]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative w-full min-h-screen bg-black">
      {/* Enhanced progress indicator */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-white/5 z-50 backdrop-blur-sm">
        <div
          className="h-full bg-gradient-to-r from-electric-purple via-cyber-cyan to-hot-pink transition-all duration-300"
          style={{ width: `${scrollProgress}%`, boxShadow: `0 0 20px rgba(108, 99, 255, 0.6)` }}
        />
      </div>

      {/* All scenes */}
      <main className="relative w-full">
        <Scene1Awakening />
        <Scene2Identity />
        <Scene3Capability />
        <Scene4Worlds />
        <Scene5Journey />
        <Scene6Contact />
      </main>
    </div>
  );
}

export default App;
