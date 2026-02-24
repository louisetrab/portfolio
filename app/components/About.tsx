'use client';

import { motion } from 'framer-motion';

export default function About() {
  const expertise = [
    {
      icon: '💻',
      title: 'Frontend Dev.',
      description: 'Vue.js | Next.js | React | TypeScript | HTML | CSS/SCSS | TailwindCSS | Wordpress | Umbraco | Node.js | API | AI Tools | Playwright | Taiko',
    },
    {
      icon: '🎨',
      title: 'UX/UI Design',
      description: 'Figma | Adobe XD | Web Accessability | User Research | Prototyping | Design Systems | User Tests',
    },
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Optimization | A11y | Best Practices | SEO',
    },
    {
      icon: '🤝',
      title: 'Workflow:',
      description: 'Git | Jira | Trello | Slack | Azure DevOps | Notion',
    },
  ];

  return (
    <section id="om" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 sm:gap-16 md:gap-20 lg:gap-24">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32 h-fit"
          >
            <div className="bg-[var(--color-light)] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl max-w-md mx-auto lg:max-w-none">
              <div className="w-full aspect-square relative">
                <img
                  src="/portfolio/images/projects/profile.webp"
                  alt="Louise Traberg - Frontend Developer & UX Designer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8 text-center">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-2">Louise Traberg</h3>
                <p className="text-sm sm:text-base text-[var(--color-gray)] mb-3 sm:mb-4">Frontend Developer & UX Designer</p>
                <div className="flex items-center justify-center gap-2 text-sm sm:text-base text-[var(--color-primary)] font-semibold">
                  <span>📍</span>
                  <span>København, Danmark</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 sm:mb-10 md:mb-12"
            >
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-4 relative inline-block">
                Om Mig
                <div className="absolute bottom-[-10px] left-0 w-24 h-1 bg-[var(--color-primary)]"></div>
              </h2>
              <p className="text-lg sm:text-xl text-[var(--color-gray)] mt-6 sm:mt-8">Passion for design og kode</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4 sm:space-y-6 mb-10 sm:mb-12 md:mb-16"
            >
              <p className="text-lg sm:text-xl text-[var(--color-dark)] font-semibold leading-relaxed">
                Jeg er en frontend udvikler og UX designer med en passion for at skabe digitale oplevelser der gør en forskel.
              </p>
              <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed">
                I over 8 år har jeg arbejdet med at designe og bygge digitale produkter for både startups og etablerede virksomheder. Min styrke ligger i at kombinere dyb teknisk forståelse med brugercentreret design.
              </p>
              <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed">
                Jeg tror på at de bedste løsninger opstår når man kombinerer research, kreativitet og iteration. Hvert projekt er en mulighed for at lære noget nyt og skubbe grænserne for hvad der er muligt.
              </p>
              <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed">
                Når jeg ikke koder, holder jeg mig aktiv med min hund Chloé, udfordrer mig selv gennem træning og finder inspiration i rejser, Formel 1 og nye oplevelser.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {expertise.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 sm:p-8 bg-[var(--color-light)] rounded-xl sm:rounded-2xl transition-shadow hover:shadow-lg"
                >
                  <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{item.icon}</div>
                  <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-primary)] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-base text-[var(--color-gray)] leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}