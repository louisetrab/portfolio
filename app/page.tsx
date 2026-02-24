import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Projects />
      <About />
      <Contact />
      
      <footer className="py-12 px-12 lg:px-16 text-center border-t border-gray-200">
        <p className="text-[var(--color-gray)]">
          © {new Date().getFullYear()} Designed and Build by Louise Traberg
        </p>
      </footer>
    </main>
  );
}