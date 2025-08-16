import { motion } from 'motion/react';

export function Hero() {
  return (
    <h1 className="flex justify-center items-center align-center">
      Just plain text
    </h1>
    /*
    <section id="home" className="">
      <div className="max-w-4xl w-full mx-auto text-center flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white mb-6 drop-shadow-lg"
          style={{ 
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
            lineHeight: '1.2',
            fontWeight: '650'
          }}
        >
          Hi, my name is Jeremy!<br />
          I love data!
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-white/90 mb-8 drop-shadow-md"
          style={{ fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)' }}
        >
          Welcome to my corner of the internet where data tells stories
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/80 text-center"
          >
            <div className="text-sm mb-2">Scroll to explore</div>
            <div className="w-6 h-10 border-2 border-white/60 rounded-full mx-auto relative">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-3 bg-white/60 rounded-full absolute left-1/2 top-2 transform -translate-x-1/2"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
    */
  );
}