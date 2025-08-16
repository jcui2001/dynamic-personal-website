import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { BarChart3, Database, PieChart, TrendingUp } from 'lucide-react';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skills = [
    {
      icon: BarChart3,
      title: "Data Visualization",
      description: "Creating compelling charts and dashboards that tell stories"
    },
    {
      icon: Database,
      title: "Data Analysis",
      description: "Extracting insights from complex datasets with precision"
    },
    {
      icon: PieChart,
      title: "Statistical Modeling",
      description: "Building predictive models to forecast trends and patterns"
    },
    {
      icon: TrendingUp,
      title: "Business Intelligence",
      description: "Transforming data into strategic business decisions"
    }
  ];

  return (
    <section id="skills" ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center text-white mb-16 drop-shadow-lg"
          style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: '600' }}
        >
          What I Do
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-colors duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.5rem)', fontWeight: '600' }}>
                  {skill.title}
                </h3>
              </div>
              <p className="text-white/80" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)', lineHeight: '1.5' }}>
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}