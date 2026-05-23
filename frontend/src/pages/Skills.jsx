import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSkills } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import SectionHeader from '../components/SectionHeader'

function SkillBar(props) {
  var name = props.name
  var percentage = props.percentage
  var color = props.color || '#2563eb'
  var delay = props.delay || 0

  var [width, setWidth] = useState(0)
  var [visible, setVisible] = useState(false)
  var ref = { current: null }

  useEffect(function() {
    var timer = setTimeout(function() {
      setVisible(true)
    }, 300 + delay)
    return function() { clearTimeout(timer) }
  }, [delay])

  useEffect(function() {
    if (visible) {
      var timer = setTimeout(function() {
        setWidth(percentage)
      }, 100)
      return function() { clearTimeout(timer) }
    }
  }, [visible, percentage])

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: color }}></div>
          <span className="text-white font-semibold text-sm">{name}</span>
        </div>
        <span className="text-sm font-bold" style={{ color: color }}>{percentage}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
          style={{
            width: width + '%',
            background: 'linear-gradient(90deg, ' + color + ', ' + color + '99)',
          }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              animation: 'shimmer 2s infinite',
            }}
          />
        </div>
      </div>
    </div>
  )
}

function Skills() {
  var [skills, setSkills] = useState([])
  var [loading, setLoading] = useState(true)
  var [error, setError] = useState(null)
  var [activeTab, setActiveTab] = useState('all')

  useEffect(function() {
    var fetchData = async function() {
      try {
        setLoading(true)
        var res = await getSkills()
        setSkills(res.data)
      } catch(err) {
        setError('Failed to load skills.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner message="Loading skills..." />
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

  var defaultSkills = [
    { id: 1, name: 'Python', percentage: 95, category: 'python' },
    { id: 2, name: 'Django', percentage: 85, category: 'python' },
    { id: 3, name: 'Pandas', percentage: 85, category: 'python' },
    { id: 4, name: 'NumPy', percentage: 80, category: 'python' },
    { id: 5, name: 'Matplotlib', percentage: 75, category: 'python' },
    { id: 6, name: 'Web Scraping', percentage: 80, category: 'python' },
    { id: 7, name: 'HTML5', percentage: 85, category: 'web' },
    { id: 8, name: 'CSS3', percentage: 80, category: 'web' },
    { id: 9, name: 'JavaScript', percentage: 70, category: 'web' },
    { id: 10, name: 'Bootstrap', percentage: 82, category: 'web' },
    { id: 11, name: 'MySQL', percentage: 78, category: 'database' },
    { id: 12, name: 'SQLite', percentage: 85, category: 'database' },
    { id: 13, name: 'PostgreSQL', percentage: 65, category: 'database' },
  ]

  var allSkills = skills.length > 0 ? skills : defaultSkills

  var tabs = [
    { key: 'all', label: 'All Skills' },
    { key: 'python', label: 'Python' },
    { key: 'web', label: 'Web' },
    { key: 'database', label: 'Database' },
  ]

  var categoryColors = {
    python: '#2563eb',
    web: '#7c3aed',
    database: '#f59e0b',
    tools: '#10b981',
  }

  var filteredSkills = activeTab === 'all' ? allSkills : allSkills.filter(function(s) { return s.category === activeTab })

  var pythonSkills = allSkills.filter(function(s) { return s.category === 'python' })
  var webSkills = allSkills.filter(function(s) { return s.category === 'web' })
  var dbSkills = allSkills.filter(function(s) { return s.category === 'database' })

  var tools = [
    'Python 3', 'Django', 'Pandas', 'NumPy', 'Matplotlib',
    'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'MySQL',
    'SQLite', 'PostgreSQL', 'Web Scraping', 'Git', 'GitHub',
    'VS Code', 'Linux CLI', 'REST API', 'Postman', 'Excel',
  ]

  var softSkills = [
    { color: '#22d3ee', title: 'Communication', desc: 'Clear and engaging explanation of complex concepts to diverse audiences.' },
    { color: '#a78bfa', title: 'Team Leadership', desc: 'Leading workshops, hackathons and collaborative coding sessions effectively.' },
    { color: '#f59e0b', title: 'Problem Solving', desc: 'Breaking down complex problems into simple understandable actionable steps.' },
    { color: '#ef4444', title: 'Mentorship', desc: 'Guiding 500+ students in their journey to become professional developers.' },
  ]

  return (
    <div>

      {/* PAGE HERO */}
      <section className="pt-32 pb-16 relative overflow-hidden grid-bg">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(60px)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <span className="section-tag">Technical Skills</span>
            <h1 className="section-title">
              My <span className="gradient-text">Expertise</span>
            </h1>
            <div className="section-divider"></div>
            <p className="section-subtitle">
              Honed over 6+ years of development and training, here are the technologies I work with daily
            </p>
          </div>

          {/* Proficiency Legend */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {[
              { color: '#22c55e', label: 'Expert (90-100%)' },
              { color: '#3b82f6', label: 'Advanced (75-89%)' },
              { color: '#a78bfa', label: 'Intermediate (60-74%)' },
              { color: '#f59e0b', label: 'Familiar (Below 60%)' },
            ].map(function(item) {
              return (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }}></div>
                  <span className="text-slate-400 text-sm">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SKILLS WITH FILTER TABS */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {tabs.map(function(tab) {
              return (
                <button
                  key={tab.key}
                  onClick={function() { setActiveTab(tab.key) }}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
                  style={activeTab === tab.key ? {
                    background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                    color: 'white',
                    boxShadow: '0 4px 15px rgba(37,99,235,0.4)',
                  } : {
                    background: '#1e293b',
                    color: '#94a3b8',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {activeTab === 'all' && (
              <div>
                <h5 className="text-cyan-400 font-bold text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-cyan-400"></div>
                  Python and Libraries
                </h5>
                {pythonSkills.map(function(skill, i) {
                  return (
                    <SkillBar key={skill.id} name={skill.name} percentage={skill.percentage} color="#2563eb" delay={i * 100} />
                  )
                })}
              </div>
            )}

            {activeTab === 'all' && (
              <div>
                <h5 className="text-purple-400 font-bold text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-purple-400"></div>
                  Web Technologies
                </h5>
                {webSkills.map(function(skill, i) {
                  return (
                    <SkillBar key={skill.id} name={skill.name} percentage={skill.percentage} color="#7c3aed" delay={i * 100} />
                  )
                })}
              </div>
            )}

            {activeTab === 'all' && (
              <div>
                <h5 className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
                  <div className="w-4 h-0.5 bg-yellow-400"></div>
                  Database
                </h5>
                {dbSkills.map(function(skill, i) {
                  return (
                    <SkillBar key={skill.id} name={skill.name} percentage={skill.percentage} color="#f59e0b" delay={i * 100} />
                  )
                })}
              </div>
            )}

            {activeTab !== 'all' && (
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredSkills.length > 0 ? (
                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredSkills.map(function(skill, i) {
                      return (
                        <SkillBar
                          key={skill.id}
                          name={skill.name}
                          percentage={skill.percentage}
                          color={categoryColors[skill.category] || '#2563eb'}
                          delay={i * 100}
                        />
                      )
                    })}
                  </div>
                ) : (
                  <div className="md:col-span-2 text-center py-12 text-slate-400">
                    No skills found in this category. Add them via admin panel!
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </section>

      {/* TOOLS AND TECHNOLOGIES */}
      <section className="py-20 bg-slate-800/30 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="Tools and Technologies"
            title="What I"
            highlight="Work With"
            subtitle="Technologies and tools I use in my daily development and training work"
          />

          <div className="flex flex-wrap justify-center gap-3">
            {tools.map(function(tool) {
              return (
                <div
                  key={tool}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 transition-all duration-300 cursor-default"
                  style={{
                    background: '#1e293b',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                  onMouseEnter={function(e) {
                    e.currentTarget.style.borderColor = 'rgba(37,99,235,0.4)'
                    e.currentTarget.style.color = '#22d3ee'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(37,99,235,0.15)'
                  }}
                  onMouseLeave={function(e) {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                    e.currentTarget.style.color = '#cbd5e1'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {tool}
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* SOFT SKILLS */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="Beyond Code"
            title="Soft"
            highlight="Skills"
            subtitle="Technical skills are important, but these qualities make the difference"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softSkills.map(function(item) {
              return (
                <div key={item.title} className="card text-center">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: item.color + '20', border: '1px solid ' + item.color + '40' }}>
                    <svg width="24" height="24" fill="none" stroke={item.color} strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 00-3-3.87" />
                      <path d="M16 3.13a4 4 0 010 7.75" />
                    </svg>
                  </div>
                  <h5 className="text-white font-bold text-base mb-2">{item.title}</h5>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-800/30">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="card p-12">
            <h3 className="text-3xl font-black text-white mb-4">
              Want to See These Skills <span className="gradient-text">In Action?</span>
            </h3>
            <p className="text-slate-400 mb-8">
              Check out my projects to see how I apply these skills in real-world applications.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/projects" className="btn-primary">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                View Projects
              </Link>
              <Link to="/contact" className="btn-outline">
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Skills
