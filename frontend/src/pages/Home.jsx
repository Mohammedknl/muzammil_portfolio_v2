import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProfile, getFeaturedProjects } from '../services/api'
import Counter from '../components/Counter'
import Typewriter from '../components/Typewriter'
import SectionHeader from '../components/SectionHeader'
import LoadingSpinner from '../components/LoadingSpinner'

function Home() {
  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(function() {
    var fetchData = async function() {
      try {
        setLoading(true)
        var profileRes = await getProfile()
        setProfile(profileRes.data)
        try {
          var projectsRes = await getFeaturedProjects()
          setProjects(projectsRes.data)
        } catch(e) {
          setProjects([])
        }
      } catch(err) {
        setError('Failed to load data. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner message="Loading portfolio..." />
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button onClick={function() { window.location.reload() }} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center relative overflow-hidden grid-bg pt-20">

        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #2563eb, transparent)', filter: 'blur(80px)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(80px)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left - Text Content */}
            <div>

              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                Available for Training and Freelance
              </div>

              <h1 className="text-5xl sm:text-6xl font-black text-white leading-tight mb-4">
                Hi, I am
                <br />
                <span className="gradient-text">
                  {profile ? profile.full_name.split(' ')[0] : 'Mohammed'}
                </span>
                <br />
                <span className="gradient-text">
                  {profile ? profile.full_name.split(' ').slice(1).join(' ') : 'Muzammil'}
                </span>
              </h1>

              <div className="text-xl sm:text-2xl text-slate-400 mb-6 h-8">
                I am a <Typewriter />
              </div>

              <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-lg">
                {profile ? profile.short_bio : 'Passionate Python Developer and Trainer with 6+ years of experience empowering learners in Hyderabad.'}
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link to="/contact" className="btn-primary">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Hire Me
                </Link>

                <Link to="/projects" className="btn-outline">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  View Projects
                </Link>

                {profile && profile.resume_file_url && (
                  <a href={profile.resume_file_url} target="_blank" rel="noreferrer" className="btn-outline">
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download CV
                  </a>
                )}
              </div>

              <div className="flex items-center gap-4">
                <span className="text-slate-500 text-sm">Follow me:</span>

                {profile && profile.github_url && (
                  <a href={profile.github_url} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                )}

                {profile && profile.linkedin_url && (
                  <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}

                {profile && profile.whatsapp_number && (
                  <a href={'https://wa.me/' + profile.whatsapp_number} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-slate-800">
                <div className="text-center">
                  <div className="text-3xl font-black gradient-text">
                    <Counter target={profile ? profile.years_experience : 6} suffix="+" />
                  </div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mt-1">Years Exp.</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black gradient-text">
                    <Counter target={profile ? profile.students_trained : 500} suffix="+" />
                  </div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mt-1">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black gradient-text">
                    <Counter target={profile ? profile.projects_completed : 50} suffix="+" />
                  </div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mt-1">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black gradient-text">
                    <Counter target={profile ? profile.completion_rate : 100} suffix="%" />
                  </div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mt-1">Completion</div>
                </div>
              </div>

            </div>

            {/* Right - IMPROVED Profile Image */}
            <div className="flex justify-center items-center">
              <div className="relative" style={{ width: '420px', height: '480px' }}>

                {/* Animated gradient background card */}
                <div
                  className="absolute rounded-3xl"
                  style={{
                    inset: '0',
                    background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.15), rgba(6,182,212,0.1))',
                    border: '1px solid rgba(37,99,235,0.2)',
                    zIndex: 0,
                  }}
                />

                {/* Profile image container */}
                <div
                  className="absolute rounded-2xl overflow-hidden"
                  style={{
                    top: '20px',
                    left: '20px',
                    right: '20px',
                    height: '320px',
                    border: '2px solid rgba(37,99,235,0.3)',
                    zIndex: 5,
                  }}
                >
                  {profile && profile.profile_image_url ? (
                    <img
                      src={profile.profile_image_url}
                      alt={profile.full_name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ background: '#1e293b' }}>
                      <span className="text-6xl font-black gradient-text">MM</span>
                    </div>
                  )}

                  {/* Gradient overlay on bottom of image */}
                  <div
                    className="absolute bottom-0 left-0 right-0"
                    style={{
                      height: '80px',
                      background: 'linear-gradient(to top, rgba(15,23,42,0.8), transparent)',
                    }}
                  />
                </div>

                {/* Bottom stats bar inside card */}
                <div
                  className="absolute bottom-4 left-4 right-4 rounded-2xl p-4 flex justify-around"
                  style={{
                    background: 'rgba(30,41,59,0.95)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    zIndex: 10,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div className="text-center">
                    <div className="text-lg font-black" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>6+</div>
                    <div className="text-slate-400 text-xs mt-0.5">Years</div>
                  </div>
                  <div className="w-px bg-slate-700"></div>
                  <div className="text-center">
                    <div className="text-lg font-black" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>500+</div>
                    <div className="text-slate-400 text-xs mt-0.5">Students</div>
                  </div>
                  <div className="w-px bg-slate-700"></div>
                  <div className="text-center">
                    <div className="text-lg font-black" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>100%</div>
                    <div className="text-slate-400 text-xs mt-0.5">Completion</div>
                  </div>
                </div>

                {/* Floating Badge 1 - Top Left - Python Expert */}
                <div
                  className="absolute flex items-center gap-2 rounded-xl px-3 py-2 shadow-xl"
                  style={{
                    top: '10px',
                    left: '-15px',
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    border: '1px solid rgba(37,99,235,0.5)',
                    zIndex: 20,
                    animation: 'floatUp 3s ease-in-out infinite',
                    boxShadow: '0 4px 20px rgba(37,99,235,0.4)',
                  }}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
                    <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white text-xs font-bold">Python Expert</div>
                    <div className="flex gap-0.5 mt-0.5">
                      {[1,2,3,4,5].map(function(s) { return <div key={s} className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div> })}
                    </div>
                  </div>
                </div>

                {/* Floating Badge 2 - Right - Top Rated */}
                <div
                  className="absolute flex items-center gap-2 rounded-xl px-3 py-2 shadow-xl"
                  style={{
                    top: '80px',
                    right: '-20px',
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    border: '1px solid rgba(245,158,11,0.5)',
                    zIndex: 20,
                    animation: 'floatDown 3.5s ease-in-out infinite',
                    boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
                  }}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                    <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-yellow-400 text-xs font-bold">Top Rated</div>
                    <div className="text-slate-400 text-xs">Trainer</div>
                  </div>
                </div>

                {/* Floating Badge 3 - Left middle - Available */}
                <div
                  className="absolute flex items-center gap-2 rounded-xl px-3 py-2 shadow-xl"
                  style={{
                    top: '200px',
                    left: '-20px',
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    border: '1px solid rgba(16,185,129,0.5)',
                    zIndex: 20,
                    animation: 'floatUp 4s ease-in-out infinite',
                    animationDelay: '1s',
                    boxShadow: '0 4px 20px rgba(16,185,129,0.3)',
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <div>
                    <div className="text-green-400 text-xs font-bold">Available Now</div>
                    <div className="text-slate-400 text-xs">For Projects</div>
                  </div>
                </div>

                {/* Floating Badge 4 - Right bottom - Django */}
                <div
                  className="absolute flex items-center gap-2 rounded-xl px-3 py-2 shadow-xl"
                  style={{
                    top: '260px',
                    right: '-15px',
                    background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                    border: '1px solid rgba(124,58,237,0.5)',
                    zIndex: 20,
                    animation: 'floatDown 4s ease-in-out infinite',
                    animationDelay: '0.5s',
                    boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
                  }}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}>
                    <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-purple-400 text-xs font-bold">Django Dev</div>
                    <div className="text-slate-400 text-xs">Full Stack</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SKILLS STRIP */}
      <section className="py-6 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6">
            {['Python', 'Django', 'Pandas', 'NumPy', 'Matplotlib', 'MySQL', 'HTML', 'CSS', 'Bootstrap'].map(function(skill) {
              return (
                <div key={skill} className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  {skill}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* WHAT I DO SECTION */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="What I Do"
            title="My"
            highlight="Expertise"
            subtitle="Combining development skills with training expertise to deliver real-world value"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { bg: 'rgba(37,99,235,0.1)', border: 'rgba(37,99,235,0.2)', color: '#22d3ee', title: 'Python Development', desc: 'Building powerful applications using Python, including automation scripts, data analysis pipelines, and backend systems.' },
              { bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.2)', color: '#a78bfa', title: 'Django Web Apps', desc: 'Developing full-stack web applications with Django, REST APIs, database integration, and responsive frontends.' },
              { bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.2)', color: '#22d3ee', title: 'Python Training', desc: 'Delivering comprehensive Python courses for beginners to advanced learners, with hands-on workshops and mentorship.' },
              { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)', color: '#f59e0b', title: 'Data Analysis', desc: 'Analysing and visualising data using Pandas, NumPy and Matplotlib to extract meaningful insights.' },
              { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.2)', color: '#10b981', title: 'Web Scraping', desc: 'Extracting and processing web data using BeautifulSoup and Requests for research and automation needs.' },
              { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.2)', color: '#ef4444', title: 'Database Design', desc: 'Designing and managing relational databases using MySQL, SQLite and PostgreSQL for scalable applications.' },
            ].map(function(item) {
              return (
                <div key={item.title} className="card">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ background: item.bg, border: '1px solid ' + item.border }}>
                    <svg width="28" height="28" fill="none" stroke={item.color} strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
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

      {/* FEATURED PROJECTS */}
      {projects.length > 0 && (
        <section className="py-24 bg-slate-800/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            <SectionHeader
              tag="My Work"
              title="Featured"
              highlight="Projects"
              subtitle="A selection of real-world Python and Django projects"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {projects.map(function(project) {
                return (
                  <div key={project.id} className="card overflow-hidden p-0">
                    <div className="h-44 bg-slate-700/50 flex items-center justify-center relative">
                      {project.image_url ? (
                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                      ) : (
                        <svg width="48" height="48" fill="none" stroke="#334155" strokeWidth="1.5" viewBox="0 0 24 24">
                          <rect x="2" y="3" width="20" height="14" rx="2" />
                          <line x1="8" y1="21" x2="16" y2="21" />
                          <line x1="12" y1="17" x2="12" y2="21" />
                        </svg>
                      )}
                      {project.is_featured && (
                        <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                          Featured
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h5 className="text-white font-bold mb-2">{project.title}</h5>
                      <p className="text-slate-400 text-sm mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech_list && project.tech_list.slice(0, 3).map(function(tech) {
                          return (
                            <span key={tech} className="text-xs bg-blue-500/10 border border-blue-500/20 text-cyan-400 px-2 py-0.5 rounded">
                              {tech}
                            </span>
                          )
                        })}
                      </div>
                      <div className="flex gap-2">
                        {project.github_link && (
                          <a href={project.github_link} target="_blank" rel="noreferrer" className="text-xs bg-slate-700 border border-slate-600 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition-all duration-300">
                            GitHub
                          </a>
                        )}
                        {project.live_link && (
                          <a href={project.live_link} target="_blank" rel="noreferrer" className="text-xs bg-blue-500/10 border border-blue-500/20 text-cyan-400 px-3 py-1.5 rounded-lg transition-all duration-300">
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="text-center">
              <Link to="/projects" className="btn-outline">View All Projects</Link>
            </div>

          </div>
        </section>
      )}

      {/* CALL TO ACTION */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-12 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #2563eb, transparent)', filter: 'blur(40px)' }}
            />
            <h3 className="text-3xl font-black text-white mb-4">
              Interested in Working
              <span className="gradient-text"> Together?</span>
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Whether you need Python training for your team, a Django web application,
              or data analysis solutions, I am ready to help you succeed!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Get In Touch
              </Link>
              <Link to="/about" className="btn-outline">
                Learn More About Me
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
