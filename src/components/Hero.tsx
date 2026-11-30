"use client"

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import Image from 'next/image'

export default function Hero() {
  const { t } = useLanguage()

  const technologies = [
    { name: "React.js" },
    { name: "Next.js" },
    { name: "Node.js" },
    { name: "NestJS" },
    { name: "TypeScript" },
  ]

  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      text: t.hero.email,
      href: `mailto:${t.hero.email}`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      text: t.hero.phone,
      href: `tel:${t.hero.phone.replace(/\s+/g, '')}`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      text: t.hero.location,
      href: undefined as string | undefined
    }
  ]

  return (
    <section id="hero" className="min-h-screen min-h-[100svh] flex items-center justify-center relative overflow-hidden pt-16">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Avatar */}
          <div className="mb-8">
            <div className="w-32 h-32 md:w-56 md:h-56 rounded-full mx-auto overflow-hidden bg-[#161b27] border-4 border-accent shadow-[0_0_20px_rgb(var(--accent)/0.3)]">
              <Image
                src="/assets/images/avt-v2.webp"
                alt="Nguyễn Huỳnh (Nguyen Huynh), Senior Full Stack Developer"
                width={224}
                height={224}
                className="w-full h-full object-contain translate-y-5"
                priority
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-800 dark:text-white mb-4 md:mb-6">
            {t.hero.name}
          </h1>

          <h2 className="text-2xl md:text-3xl text-accent mb-6 drop-shadow-[0_0_12px_rgb(var(--accent)/0.35)]">
            {t.hero.title}
          </h2>

          <p className="text-base md:text-xl text-gray-600 dark:text-gray-300 mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
            {/* One block per line so text-wrap: balance can even out each line (it skips forced breaks) */}
            {t.hero.description.split('\n').map((line) => (
              <span key={line} className="block text-balance">{line}</span>
            ))}
          </p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-1 sm:gap-4 justify-center items-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {contactInfo.map((item, index) => {
              const content = (
                <>
                  <span aria-hidden="true">{item.icon}</span>
                  {item.text}
                </>
              )
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + (index * 0.05) }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-gray-600 dark:text-gray-300 hover:text-accent active:bg-accent/10 transition-colors touch-manipulation"
                    >
                      {content}
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 min-h-[44px] px-3 text-gray-600 dark:text-gray-300">
                      {content}
                    </span>
                  )}
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-1.5 md:gap-3 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {technologies.map((tech, index) => (
              <motion.span
                key={tech.name}
                className="px-2.5 md:px-4 py-2 bg-accent/10 text-accent border border-accent/25 rounded-full text-xs md:text-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + (index * 0.05) }}
              >
                {tech.name}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-accent text-gray-900 font-semibold hover:brightness-110 active:scale-[0.98] transition touch-manipulation"
            >
              {t.hero.ctaContact}
            </a>
            <a
              href="#experience"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-black/15 dark:border-white/20 text-gray-800 dark:text-white font-semibold hover:border-accent hover:text-accent active:scale-[0.98] transition touch-manipulation"
            >
              {t.hero.ctaExperience}
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  )
}