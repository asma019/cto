import { useState, useEffect, useRef } from 'react'
import { bioData } from '../data/bio'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const skills = [
    { category: 'Frontend', items: ['React', 'JavaScript/TypeScript', 'Tailwind CSS', 'HTML5/CSS3'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'GraphQL'] },
    { category: 'Tools', items: ['Git', 'Docker', 'CI/CD', 'Agile/Scrum'] },
  ]

  const highlights = [
    { value: '5+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '20+', label: 'Happy Clients' },
    { value: '100%', label: 'Commitment' },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen bg-white px-4 sm:px-6 lg:px-8 py-20"
      aria-label="About section"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">
                Building Digital Experiences
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  With over 5 years of experience in software development, I specialize in creating
                  scalable, user-friendly applications that solve real-world problems. My journey in
                  tech has been driven by a passion for continuous learning and innovation.
                </p>
                <p>
                  I believe in writing clean, maintainable code and following best practices to
                  deliver high-quality solutions. Whether it's building responsive frontends or
                  architecting robust backends, I approach each project with enthusiasm and attention
                  to detail.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to
                  open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href={`mailto:${bioData.email}`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 py-1"
                  aria-label={`Send email to ${bioData.email}`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {bioData.email}
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Skills & Expertise</h3>
              <div className="space-y-6">
                {skills.map((skillGroup) => (
                  <div key={skillGroup.category} className="space-y-3">
                    <h4 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2 ml-4">
                      {skillGroup.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {highlights.map((highlight, index) => (
              <div
                key={highlight.label}
                className="text-center p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {highlight.value}
                </div>
                <div className="text-sm lg:text-base text-gray-600 font-medium">
                  {highlight.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
