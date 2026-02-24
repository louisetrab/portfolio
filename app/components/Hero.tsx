'use client';

import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hjem" className="min-h-screen flex items-center px-12 lg:px-16 py-32 relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute w-[300px] h-[300px] rounded-full bg-[var(--color-primary)] opacity-[0.08] top-[10%] right-[10%] animate-float"></div>
        <div className="absolute w-[200px] h-[200px] bg-[var(--color-secondary)] opacity-[0.08] bottom-[20%] left-[5%] rotate-45 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute w-0 h-0 border-l-[150px] border-l-transparent border-r-[150px] border-r-transparent border-b-[260px] border-b-[var(--color-accent)] opacity-[0.08] top-[50%] right-[30%] animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h1
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 1, delay: 0.2 }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6"
            >
              Jeg skaber{' '}
              <span className="relative inline-block">
                <span className="text-[var(--color-primary)]">digitale oplevelser</span>
                <span className="absolute bottom-2 left-[-10px] right-[-10px] h-5 bg-[var(--color-accent)]/30 -z-10 -skew-y-2"></span>
              </span>{' '}
              der gør en forskel
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 1, delay: 0.4 }}
              className="text-xl text-[var(--color-gray)] leading-relaxed mb-10"
            >
              Frontend udvikler & UX designer med passion for brugercentreret design og clean code. Jeg bygger interfaces der både ser fantastiske ud og fungerer perfekt.
            </motion.p>

            <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap sm:justify-start gap-2.5 sm:gap-4 mb-6 sm:mb-10"
          >
            {['Frontend', 'UX-Design', 'Prototyping', 'Optimization'].map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 sm:px-6 sm:py-2 bg-white border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold rounded-full text-xs sm:text-sm transition-all hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </motion.div>

            <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap gap-2.5 sm:gap-4 md:gap-6"
          >
            <button
              onClick={() => scrollToSection('projekter')}
              className="px-4 py-2.5 sm:px-6 sm:py-3 md:px-10 md:py-4 bg-[var(--color-primary)] text-white text-sm sm:text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Se Mine Projekter
            </button>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="px-4 py-2.5 sm:px-6 sm:py-3 md:px-10 md:py-4 bg-transparent border-2 border-[var(--color-dark)] text-[var(--color-dark)] text-sm sm:text-base md:text-lg font-semibold rounded-full transition-all hover:bg-[var(--color-dark)] hover:text-white"
            >
              Kontakt Mig
            </button>
          </motion.div>
          </div>

          <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="bg-white p-6 sm:p-9 md:p-12 rounded-3xl shadow-2xl relative rotate-3 transition-transform hover:rotate-0 hover:scale-105">
            <div className="absolute top-[-10px] left-[-10px] right-[10px] bottom-[10px] bg-[var(--color-accent)] rounded-3xl -z-10"></div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {[
                { number: '20+', label: 'Projekter' },
                { number: '9+', label: 'Års erfaring' },
                { number: '100%', label: 'Dedication' },
                { number: '15+', label: 'Glade kunder' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-[var(--color-primary)] mb-1 sm:mb-1.5 md:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-sm md:text-base text-[var(--color-dark)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}