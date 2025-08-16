import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Linkedin, Github, MessageCircle } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "jeremy@example.com",
      href: "mailto:jeremy@example.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: "https://linkedin.com/in/jeremy"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View my work",
      href: "https://github.com/jeremy"
    }
  ];

  return (
    <section id="contact" ref={ref} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-white mb-8 drop-shadow-lg"
          style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: '600' }}
        >
          Let's Connect
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-white/90 mb-12"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', lineHeight: '1.6' }}
        >
          Have an interesting dataset or want to discuss data insights? 
          I'd love to hear from you!
        </motion.p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 block"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white mb-2" style={{ fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)', fontWeight: '600' }}>
                {method.label}
              </h3>
              <p className="text-white/80" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}>
                {method.value}
              </p>
            </motion.a>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="flex items-center justify-center text-white/70"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          <span style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}>
            Always open to new opportunities and collaborations
          </span>
        </motion.div>
      </div>
    </section>
  );
}