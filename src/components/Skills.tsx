"use client"

import { useLanguage } from '@/contexts/LanguageContext'

export default function Skills() {
  const { t } = useLanguage()
  // Grouped tags instead of self-rated percentage bars, which recruiters read as noise.
  const skillCategories = [
    { title: t.skills.frontend, skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"] },
    { title: t.skills.backend, skills: ["Node.js", "NestJS", "GraphQL", "RESTful APIs", "Socket.IO", "Laravel", "PHP"] },
    { title: t.skills.database, skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Docker", "Kubernetes (KEDA)", "AWS S3"] },
    { title: t.skills.mobile, skills: ["React Native", "Puppeteer", "Playwright", "Chatbots", "Browser Extensions", "Testing", "Agile/Scrum"] },
  ]

  return (
    <section id="skills" className="py-10 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-8">
          {t.skills.title}
        </h2>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-5 md:gap-8">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="bg-white dark:bg-[#161b27] rounded-xl p-5 md:p-6 shadow-sm dark:shadow-black/30 border border-black/[0.07] dark:border-white/[0.07] relative z-10"
              >
                <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white mb-4">
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 rounded-full text-sm bg-accent/10 text-accent border border-accent/25"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Additional strengths */}
          <div className="mt-8 md:mt-12 text-center">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-6">
              {t.skills.coreStrengths}
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  label: t.skills.performance,
                  icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />,
                },
                {
                  label: t.skills.cleanCode,
                  icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
                },
                {
                  label: t.skills.teamwork,
                  icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
                },
              ].map((item) => (
                <div
                  key={item.label.title}
                  className="bg-white dark:bg-[#161b27] rounded-xl p-6 shadow-sm dark:shadow-black/30 border border-black/[0.07] dark:border-white/[0.07] relative z-10"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {item.icon}
                      </svg>
                    </div>
                    <h4 className="font-bold text-gray-800 dark:text-white">{item.label.title}</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed text-left">
                    {item.label.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}