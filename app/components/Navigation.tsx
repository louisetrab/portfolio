'use client';

import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--color-light)]/95 backdrop-blur-lg border-b-2 border-[var(--color-primary)] shadow-lg'
            : 'bg-[var(--color-light)]/95 backdrop-blur-lg border-b-2 border-[var(--color-primary)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-6 flex justify-between items-center">
          <div className="font-serif text-xl sm:text-2xl md:text-3xl font-black text-[var(--color-dark)] relative group">
            LOUISE TRABERG
            <div className="absolute bottom-[-5px] left-0 w-3/5 h-1 bg-[var(--color-primary)] animate-pulse-green"></div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            <ul className="flex gap-6 lg:gap-10 list-none">
              {[
                { name: 'Hjem', id: 'hjem' },
                { name: 'Projekter', id: 'projekter' },
                { name: 'Om Mig', id: 'om' },
                { name: 'Kontakt', id: 'kontakt' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-[var(--color-dark)] font-semibold relative group cursor-pointer hover:text-[var(--color-primary)] transition-colors"
                  >
                    {item.name}
                    <span className="absolute bottom-[-5px] left-0 w-0 h-[3px] bg-[var(--color-primary)] transition-all duration-300 group-hover:w-full"></span>
                  </button>
                </li>
              ))}
            </ul>

            <a 
              href="/cv/CV_Louise_Traberg.pdf"
              download
              className="px-4 lg:px-6 py-2 lg:py-3 bg-[var(--color-primary)] text-white font-semibold rounded-full hover:bg-[var(--color-dark)] transition-all hover:-translate-y-1 hover:shadow-lg flex items-center gap-2 text-sm lg:text-base"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 lg:h-5 lg:w-5" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path 
                  fillRule="evenodd" 
                  d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" 
                  clipRule="evenodd" 
                />
              </svg>
              <span className="hidden lg:inline">Download CV</span>
              <span className="lg:hidden">CV</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-[var(--color-primary)] transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-[var(--color-primary)] transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-[var(--color-primary)] transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed inset-0 top-[73px] bg-[var(--color-light)] z-40 overflow-y-auto transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col p-8">
          <ul className="flex flex-col gap-6 mb-8">
            {[
              { name: 'Hjem', id: 'hjem' },
              { name: 'Projekter', id: 'projekter' },
              { name: 'Om Mig', id: 'om' },
              { name: 'Kontakt', id: 'kontakt' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="text-2xl font-semibold text-[var(--color-dark)] hover:text-[var(--color-primary)] transition-colors w-full text-left"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          <a 
            href="/cv/CV_Louise_Traberg.pdf"
            download
            onClick={() => setMobileMenuOpen(false)}
            className="px-8 py-4 bg-[var(--color-primary)] text-white font-semibold rounded-full hover:bg-[var(--color-dark)] transition-all flex items-center justify-center gap-2 text-lg"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path 
                fillRule="evenodd" 
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" 
                clipRule="evenodd" 
              />
            </svg>
            Download CV
          </a>
        </div>
      </div>
    </>
  );
}