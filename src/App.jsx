import { motion, useScroll, useTransform } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

export default function App() {
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress to different background colors
  const backgroundGradient = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    ]
  );

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <motion.div 
      className="min-h-screen w-full"
      style={{ background: backgroundGradient }}
    >
      <Navigation onNavigate={scrollToSection} />
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Contact />
      </div>
    </motion.div>
  );
}