import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" ref={ref} className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-white mb-8 drop-shadow-lg"
          style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: '600' }}
        >
          About Me
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
        >
          <p className="text-white/90 mb-6" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: '1.6' }}>
            I'm a passionate data enthusiast who believes that every dataset has a story to tell. 
            With a background in analytics and visualization, I transform complex information into 
            clear, actionable insights.
          </p>
          
          <p className="text-white/90" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: '1.6' }}>
            When I'm not diving deep into data, you can find me exploring new visualization techniques, 
            learning about emerging trends in data science, or sharing knowledge with the community.
          </p>
        </motion.div>
      </div>
    </section>
  );
}