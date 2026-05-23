import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProjects } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import SectionHeader from '../components/SectionHeader'

function Projects() {
  var [projects, setProjects] = useState([])
  var [loading, setLoading] = useState(true)
  var [error, setError] = useState(null)
  var [activeFilter, setActiveFilter] = useState('all')

  useEffect(function() {
    var fetchData = async function() {
      try {
        setLoading(true)
        var res = await getProjects()
        setProjects(res.data)
      } catch(err) {
        setError('Failed to load projects.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner message="Loading projects..." />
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

  var defaultProjects = [
    { id: 1, title: 'Django Portfolio Website', description: 'A fully dynamic personal portfolio website built with Django, featuring admin panel, contact form and responsive design.', tech_list: ['Python', 'Django', 'SQLite', 'Bootstrap'], category: 'django', is_featured: true, github_link: 'https://github.com/Mohammedknl', live_link: null, image_url: null },
    { id: 2, title: 'Sales Data Analysis Dashboard', description: 'Analysed large sales datasets using Pandas and NumPy, visualised insights with Matplotlib and Seaborn charts.', tech_list: ['Python', 'Pandas', 'NumPy', 'Matplotlib'], category: 'data', is_featured: true, github_link: 'https://github.com/Mohammedknl', live_link: null, image_url: null },
    { id: 3, title: 'Python Web Scraping Tool', description: 'Built an automated web scraping tool using BeautifulSoup and Requests to extract and store structured data.', tech_list: ['Python', 'BeautifulSoup', 'Requests', 'CSV'], category: 'python', is_featured: false, github_link: 'https://github.com/Mohammedknl', live_link: null, image_url: null },
    { id: 4, title: 'Student Management System', description: 'A full-featured student management system built with Django including attendance, grades and progress tracking modules.', tech_list: ['Python', 'Django', 'MySQL', 'HTML'], category: 'django', is_featured: true, github_link: 'https://github.com/Mohammedknl', live_link: null, image_url: null },
    { id: 5, title: 'Python Automation Scripts', description: 'Collection of Python automation scripts for file management, email automation, PDF generation and report scheduling.', tech_list: ['Python', 'smtplib', 'os', 'schedule'], category: 'python', is_featured: false, github_link: 'https://github.com/Mohammedknl', live_link: null, image_url: null },
    { id: 6, title: 'Excel Report Automation', description: 'Automated monthly Excel report generation using OpenPyXL and Pandas, saving hours of manual data processing work.', tech_list: ['Python', 'Pandas', 'OpenPyXL', 'Excel'], category: 'data', is_featured: false, github_link: 'https://github.com/Mohammedknl', live_link: null, image_url: null },
  ]

  var allProjects = projects.length > 0 ? projects : defaultProjects

  var filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'python', label: 'Python' },
    { key: 'django', label: 'Django' },
    { key: 'data', label: 'Data Analysis' },
    { key: 'web', label: 'Web' },
  ]

  var categoryColors = {
    python: { bg: 'rgba(37,99,235,0.1)', border: 'rgba(37,99,235,0.3)', text: '#22d3ee', label: 'Python' },
    django: { bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.3)', text: '#a78bfa', label: 'Django' },
    data: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', text: '#f59e0b', label: 'Data Analysis' },
    web: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', text: '#10b981', label: 'Web' },
    other: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', text: '#ef4444', label: 'Other' },
  }

  var filteredProjects = activeFilter === 'all'
    ? allProjects
    : allProjects.filter(function(p) { return p.category === activeFilter })

  return (
    <div>

      {/* PAGE HERO */}
      <section className="pt-32 pb-16 relative overflow-hidden grid-bg">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #2563eb, transparent)', filter: 'blur(60px)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <span className="section-tag">My Work</span>
            <h1 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <div className="section-divider"></div>
            <p className="section-subtitle">
              A collection of real-world Python and Django projects built with passion and precision
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map(function(filter) {
              var isActive = activeFilter === filter.key
              return (
                <button
                  key={filter.key}
                  onClick={function() { setActiveFilter(filter.key) }}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2"
                  style={isActive ? {
                    background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                    color: 'white',
                    boxShadow: '0 4px 15px rgba(37,99,235,0.4)',
                  } : {
                    background: '#1e293b',
                    color: '#94a3b8',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {filter.label}
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)',
                      color: isActive ? 'white' : '#64748b',
                    }}
                  >
                    {filter.key === 'all' ? allProjects.length : allProjects.filter(function(p) { return p.category === filter.key }).length}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(function(project) {
                var catStyle = categoryColors[project.category] || categoryColors.other
                return (
                  <div
                    key={project.id}
                    className="rounded-2xl overflow-hidden flex flex-col transition-all duration-300"
                    style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}
                    onMouseEnter={function(e) {
                      e.currentTarget.style.borderColor = 'rgba(37,99,235,0.3)'
                      e.currentTarget.style.transform = 'translateY(-8px)'
                      e.currentTarget.style.boxShadow = '0 25px 50px rgba(37,99,235,0.15)'
                    }}
                    onMouseLeave={function(e) {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >

                    {/* Image Area */}
                    <div className="relative h-48 flex items-center justify-center overflow-hidden" style={{ background: 'rgba(30,41,59,0.8)' }}>
                      {project.image_url ? (
                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: catStyle.bg, border: '1px solid ' + catStyle.border }}>
                            <svg width="28" height="28" fill="none" stroke={catStyle.text} strokeWidth="2" viewBox="0 0 24 24">
                              <rect x="2" y="3" width="20" height="14" rx="2" />
                              <line x1="8" y1="21" x2="16" y2="21" />
                              <line x1="12" y1="17" x2="12" y2="21" />
                            </svg>
                          </div>
                          <span className="text-slate-500 text-xs">{project.title}</span>
                        </div>
                      )}

                      {/* Category badge */}
                      <div
                        className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{ background: catStyle.bg, border: '1px solid ' + catStyle.border, color: catStyle.text }}
                      >
                        {catStyle.label}
                      </div>

                      {/* Featured badge */}
                      {project.is_featured && (
                        <div
                          className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
                          style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', color: 'white' }}
                        >
                          <svg width="10" height="10" fill="white" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                          Featured
                        </div>
                      )}

                      {/* Hover overlay with links */}
                      <div
                        className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-all duration-300"
                        style={{ background: 'rgba(15,23,42,0.85)' }}
                        onMouseEnter={function(e) { e.currentTarget.style.opacity = '1' }}
                        onMouseLeave={function(e) { e.currentTarget.style.opacity = '0' }}
                      >
                        {project.github_link && (
                          <a
                            href={project.github_link}
                            target="_blank"
                            rel="noreferrer"
                            className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-300"
                            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
                            onClick={function(e) { e.stopPropagation() }}
                          >
                            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                            </svg>
                          </a>
                        )}
                        {project.live_link && (
                          <a
                            href={project.live_link}
                            target="_blank"
                            rel="noreferrer"
                            className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-300"
                            style={{ background: 'linear-gradient(135deg, #06b6d4, #2563eb)' }}
                            onClick={function(e) { e.stopPropagation() }}
                          >
                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                          </a>
                        )}
                      </div>

                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex flex-col flex-1">
                      <h5 className="text-white font-bold text-base mb-2">{project.title}</h5>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech_list && project.tech_list.slice(0, 4).map(function(tech) {
                          return (
                            <span
                              key={tech}
                              className="text-xs px-2 py-0.5 rounded-md font-medium"
                              style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)', color: '#22d3ee' }}
                            >
                              {tech}
                            </span>
                          )
                        })}
                      </div>

                      {/* Footer Links */}
                      <div className="flex items-center gap-2 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                        {project.github_link && (
                          <a
                            href={project.github_link}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-300"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#cbd5e1' }}
                            onMouseEnter={function(e) { e.currentTarget.style.color = 'white'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
                            onMouseLeave={function(e) { e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                          >
                            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                            </svg>
                            GitHub
                          </a>
                        )}
                        {project.live_link && (
                          <a
                            href={project.live_link}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-300"
                            style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.25)', color: '#22d3ee' }}
                            onMouseEnter={function(e) { e.currentTarget.style.background = 'rgba(37,99,235,0.2)' }}
                            onMouseLeave={function(e) { e.currentTarget.style.background = 'rgba(37,99,235,0.1)' }}
                          >
                            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                            Live Demo
                          </a>
                        )}
                        {!project.github_link && !project.live_link && (
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                              <path d="M7 11V7a5 5 0 0110 0v4" />
                            </svg>
                            Private Project
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <svg width="60" height="60" fill="none" stroke="#334155" strokeWidth="1.5" viewBox="0 0 24 24" className="mx-auto mb-4">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              <p className="text-slate-400 text-lg font-semibold mb-2">No projects found</p>
              <p className="text-slate-500 text-sm">Try selecting a different category</p>
            </div>
          )}

        </div>
      </section>

      {/* GITHUB CTA */}
      <section className="py-16 bg-slate-800/30 border-y border-slate-700/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="rounded-2xl p-10 relative overflow-hidden" style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="absolute top-0 left-0 w-40 h-40 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(30px)' }} />
            <svg width="44" height="44" fill="currentColor" viewBox="0 0 24 24" className="text-slate-300 mx-auto mb-4">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            <h3 className="text-2xl font-black text-white mb-3">See More on GitHub</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              All projects and code samples are available on my GitHub profile.
              Feel free to explore, star or fork any repository!
            </p>
            <a
              href="https://github.com/Mohammedknl"
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              Visit GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-black text-white mb-4">
            Have a Project <span className="gradient-text">In Mind?</span>
          </h3>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Let us collaborate and build something amazing together with Python and Django!
          </p>
          <Link to="/contact" className="btn-primary">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Start a Project
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Projects
