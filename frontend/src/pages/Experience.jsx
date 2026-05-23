import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getExperience, getEducation } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import SectionHeader from '../components/SectionHeader'
import Counter from '../components/Counter'

function Experience() {
  var [experiences, setExperiences] = useState([])
  var [education, setEducation] = useState([])
  var [loading, setLoading] = useState(true)
  var [error, setError] = useState(null)

  useEffect(function() {
    var fetchData = async function() {
      try {
        setLoading(true)
        var expRes = await getExperience()
        setExperiences(expRes.data)
        var eduRes = await getEducation()
        setEducation(eduRes.data)
      } catch(err) {
        setError('Failed to load experience data.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner message="Loading experience..." />
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button onClick={function() { window.location.reload() }} className="btn-primary">Try Again</button>
        </div>
      </div>
    )
  }

  var defaultExperience = [
    {
      id: 1,
      job_title: 'Python Programming Trainer',
      company: 'Al-Ansar Academy',
      location: 'Hyderabad, India',
      start_date: 'Feb 2019',
      end_date: 'Present',
      is_current: true,
      responsibilities_list: [
        'Delivered comprehensive Python programming courses to diverse groups including beginners, students and working professionals.',
        'Developed and updated training materials to align with the latest advancements in Python and industry best practices.',
        'Conducted interactive coding workshops and hackathons, fostering collaboration and creativity among participants.',
        'Mentored and supported learners in their projects, resulting in numerous successful Python applications and career advancements.',
        'Recognised for consistently achieving high student satisfaction scores and maintaining a 100% course completion rate.',
        'Created and delivered engaging Python courses through online learning platforms during the Covid-19 period.',
        'Developed online resources, quizzes and assessments to enhance the learning experience and track student progress.',
      ],
    },
  ]

  var defaultEducation = [
    { id: 1, degree: 'Master of Technology (M.Tech)', institution: 'JNTUH - Jawaharlal Nehru Technological University Hyderabad', year_start: '2011', year_end: '2013' },
    { id: 2, degree: 'Bachelor of Technology (B.Tech)', institution: 'JNTUA - Jawaharlal Nehru Technological University Anantapur', year_start: '2005', year_end: '2009' },
  ]

  var expList = experiences.length > 0 ? experiences : defaultExperience
  var eduList = education.length > 0 ? education : defaultEducation

  return (
    <div>

      {/* PAGE HERO */}
      <section className="pt-32 pb-16 relative overflow-hidden grid-bg">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #2563eb, transparent)', filter: 'blur(60px)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <span className="section-tag">Work History</span>
            <h1 className="section-title">
              My <span className="gradient-text">Experience</span>
            </h1>
            <div className="section-divider"></div>
            <p className="section-subtitle">
              A journey of continuous learning, teaching and building real-world Python solutions
            </p>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-10 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { target: 6, suffix: '+', label: 'Years Experience', color: '#2563eb' },
              { target: 500, suffix: '+', label: 'Students Trained', color: '#7c3aed' },
              { target: 100, suffix: '%', label: 'Completion Rate', color: '#06b6d4' },
              { target: 50, suffix: '+', label: 'Projects Guided', color: '#10b981' },
            ].map(function(stat) {
              return (
                <div key={stat.label} className="text-center p-4 rounded-2xl" style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-3xl font-black mb-1" style={{ background: 'linear-gradient(135deg, ' + stat.color + ', ' + stat.color + '99)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    <Counter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <div className="text-slate-400 text-xs uppercase tracking-wider">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="Work Timeline"
            title="Professional"
            highlight="Journey"
            subtitle="My career path and the experiences that shaped my expertise"
          />

          <div className="relative">

            {/* Vertical line */}
            <div
              className="absolute top-0 bottom-0 hidden md:block"
              style={{
                left: '50%',
                width: '2px',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(to bottom, transparent, #2563eb 10%, #7c3aed 90%, transparent)',
              }}
            />

            {/* Mobile line */}
            <div
              className="absolute top-0 bottom-0 md:hidden"
              style={{
                left: '24px',
                width: '2px',
                background: 'linear-gradient(to bottom, transparent, #2563eb 10%, #7c3aed 90%, transparent)',
              }}
            />

            <div className="space-y-12">
              {expList.map(function(exp, index) {
                var isEven = index % 2 === 0
                var responsibilities = exp.responsibilities_list || []

                return (
                  <div key={exp.id} className="relative">

                    {/* Center node - Desktop */}
                    <div
                      className="absolute hidden md:flex items-center justify-center rounded-full z-10"
                      style={{
                        left: '50%',
                        top: '24px',
                        width: '52px',
                        height: '52px',
                        transform: 'translateX(-50%)',
                        background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                        boxShadow: '0 0 0 4px #0f172a, 0 0 0 8px rgba(37,99,235,0.2)',
                      }}
                    >
                      <svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                      </svg>
                    </div>

                    {/* Mobile node */}
                    <div
                      className="absolute md:hidden flex items-center justify-center rounded-full z-10"
                      style={{
                        left: '0px',
                        top: '16px',
                        width: '48px',
                        height: '48px',
                        background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                        boxShadow: '0 0 0 4px #0f172a, 0 0 0 6px rgba(37,99,235,0.2)',
                      }}
                    >
                      <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                      </svg>
                    </div>

                    {/* Card - Desktop alternating, Mobile always right */}
                    <div className={
                      'md:w-5/12 ml-16 md:ml-0 ' +
                      (isEven ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16')
                    }>
                      <div
                        className="rounded-2xl p-6 transition-all duration-300"
                        style={{
                          background: '#1e293b',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}
                        onMouseEnter={function(e) {
                          e.currentTarget.style.borderColor = 'rgba(37,99,235,0.3)'
                          e.currentTarget.style.boxShadow = '0 20px 40px rgba(37,99,235,0.1)'
                          e.currentTarget.style.transform = 'translateY(-4px)'
                        }}
                        onMouseLeave={function(e) {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                          e.currentTarget.style.boxShadow = 'none'
                          e.currentTarget.style.transform = 'translateY(0)'
                        }}
                      >

                        {/* Card Header */}
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <div>
                            <h4 className="text-white font-black text-lg mb-1">{exp.job_title}</h4>
                            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-1">
                              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                              </svg>
                              {exp.company}
                            </div>
                            {exp.location && (
                              <div className="flex items-center gap-2 text-slate-500 text-xs">
                                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                  <circle cx="12" cy="10" r="3" />
                                </svg>
                                {exp.location}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col items-end gap-2">
                            <span
                              className="text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1"
                              style={{
                                background: exp.is_current ? 'rgba(34,197,94,0.1)' : 'rgba(37,99,235,0.1)',
                                border: '1px solid ' + (exp.is_current ? 'rgba(34,197,94,0.3)' : 'rgba(37,99,235,0.3)'),
                                color: exp.is_current ? '#22c55e' : '#22d3ee',
                              }}
                            >
                              <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                              </svg>
                              {exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}
                            </span>
                            {exp.is_current && (
                              <span className="text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                Current
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px mb-4" style={{ background: 'rgba(255,255,255,0.06)' }} />

                        {/* Responsibilities */}
                        <ul className="space-y-2.5">
                          {responsibilities.map(function(item, i) {
                            return (
                              <li key={i} className="flex items-start gap-2.5 text-slate-400 text-sm leading-relaxed">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0 mt-1.5"></div>
                                {item}
                              </li>
                            )
                          })}
                        </ul>

                      </div>
                    </div>

                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-24 bg-slate-800/30 border-y border-slate-700/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="Academic Background"
            title="Education"
            highlight="Timeline"
            subtitle="The academic foundation that supports my technical expertise"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eduList.map(function(edu, index) {
              var colors = ['#2563eb', '#7c3aed']
              var color = colors[index % colors.length]
              return (
                <div
                  key={edu.id}
                  className="rounded-2xl p-6 flex items-start gap-4"
                  style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, ' + color + ', ' + color + '99)', boxShadow: '0 4px 15px ' + color + '40' }}
                  >
                    <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                  </div>
                  <div>
                    <div
                      className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-2"
                      style={{ background: color + '20', border: '1px solid ' + color + '40', color: color }}
                    >
                      {edu.year_start} - {edu.year_end}
                    </div>
                    <h4 className="text-white font-bold text-base mb-1">{edu.degree}</h4>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      </svg>
                      {edu.institution}
                    </div>
                    {edu.description && (
                      <p className="text-slate-500 text-xs mt-2">{edu.description}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="rounded-2xl p-12 relative overflow-hidden" style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(40px)' }} />
            <svg width="48" height="48" fill="none" stroke="#22d3ee" strokeWidth="1.5" viewBox="0 0 24 24" className="mx-auto mb-4">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
            <h3 className="text-3xl font-black text-white mb-4">
              Interested in Working
              <span className="gradient-text"> Together?</span>
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Whether you need Python training for your team, a Django web application,
              or data analysis solutions, I am ready to help!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Get In Touch
              </Link>
              <Link to="/projects" className="btn-outline">
                View My Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Experience
