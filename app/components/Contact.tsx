'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xreaprnr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(`Tak for din besked, ${formData.name}! Jeg vender tilbage hurtigst muligt.`);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        alert('Noget gik galt. Prøv venligst igen.');
      }
    } catch (error) {
      alert('Kunne ikke sende beskeden. Tjek din internetforbindelse.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: <FontAwesomeIcon icon={faEnvelope} />,
      label: 'Email',
      value: 'louisetrab@gmail.com',
      href: 'mailto:louisetrab@gmail.com',
    },
    {
      icon: <FontAwesomeIcon icon={faLinkedin} />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/louisetraberg',
      href: 'https://www.linkedin.com/in/louisetraberg',
    },
    {
      icon: <FontAwesomeIcon icon={faGithub} />,
      label: 'GitHub',
      value: 'github.com/louisetrab',
      href: 'https://github.com/louisetrab',
    },
    {
      icon: <FontAwesomeIcon icon={faPhone} />,
      label: 'Telefon',
      value: '+45 61 74 30 05',
      href: 'tel:+4561743005',
    },
  ];

  return (
    <section id="kontakt" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 lg:px-16 bg-[var(--color-light)]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-4 relative inline-block">
            Lad Os Arbejde Sammen
            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-24 h-1 bg-[var(--color-primary)]"></div>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[var(--color-gray)] mt-6 sm:mt-8 px-4">
            Har du et spændende projekt? Lad os tage en snak!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 md:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              Kontakt Information
            </h3>
            <p className="text-base sm:text-lg text-[var(--color-gray)] leading-relaxed mb-8 sm:mb-10 md:mb-12">
              Jeg er altid åben for nye muligheder og samarbejder. Uanset om du har
              et konkret projekt eller bare vil sige hej, så skriv endelig.
            </p>

            <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10 md:mb-12">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 sm:gap-6 p-4 sm:p-6 bg-white rounded-xl sm:rounded-2xl transition-all hover:translate-x-2 sm:hover:translate-x-3 hover:shadow-xl group"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-lg sm:rounded-xl text-white text-xl sm:text-2xl flex-shrink-0">
                    {method.icon}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[var(--color-gray)] mb-1">
                      {method.label}
                    </h4>
                    <div className="text-base sm:text-lg font-semibold text-[var(--color-dark)] group-hover:text-[var(--color-primary)] transition-colors break-words">
                      {method.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 bg-green-100 text-green-800 rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-green flex-shrink-0"></div>
              <span>Tilgængelig for freelance projekter</span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl"
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
              Send Mig En Besked
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 font-semibold text-sm sm:text-base text-[var(--color-dark)]"
                >
                  Dit Navn *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 font-semibold text-sm sm:text-base text-[var(--color-dark)]"
                >
                  Din Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block mb-2 font-semibold text-sm sm:text-base text-[var(--color-dark)]"
                >
                  Emne
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="F.eks. Projekt forespørgsel"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 font-semibold text-sm sm:text-base text-[var(--color-dark)]"
                >
                  Besked *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Fortæl mig om dit projekt..."
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-[var(--color-primary)] text-white text-base sm:text-lg font-semibold rounded-lg sm:rounded-xl transition-all hover:bg-[var(--color-dark)] hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 group"
              >
                <span>{isSubmitting ? 'Sender...' : 'Send Besked'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}