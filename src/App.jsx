import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Skills from '@/components/sections/Skills';
import Portfolio from '@/components/sections/Portfolio';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import FloatingOrbs from '@/components/ui/FloatingOrbs';
import ScrollToTop from '@/components/ui/ScrollToTop';
import ScrollProgress from '@/components/ui/ScrollProgress';

function App() {
  const [preferredTheme, setPreferredTheme] = useState(() => {
    try {
      const savedTheme = window.localStorage.getItem('portfolio-theme');
      return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : null;
    } catch {
      return null;
    }
  });
  const [systemPrefersDark, setSystemPrefersDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  );
  const isDark = preferredTheme ? preferredTheme === 'dark' : systemPrefersDark;

  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const updateSystemTheme = ({ matches }) => setSystemPrefersDark(matches);
    colorScheme.addEventListener('change', updateSystemTheme);
    return () => colorScheme.removeEventListener('change', updateSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const handleThemeToggle = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    setPreferredTheme(nextTheme);
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The selected theme still applies for this visit.
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Global animated background */}
      <div className="fixed inset-0 z-0">
        <AnimatedBackground />
        <FloatingOrbs />
      </div>
      <div className="relative z-10">
        <Navbar isDark={isDark} onThemeToggle={handleThemeToggle} />
        
        <main>
          <Hero />
          <About />
          <Experience />
          <Education />
          <Skills />
          {/*<Portfolio />*/}
          <Testimonials/>
          <Contact />
        </main>
        
        <Footer />
      </div>
      <ScrollToTop />
      <ScrollProgress />
    </div>
  );
}

export default App;
