import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProfile, getEducation } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import SectionHeader from '../components/SectionHeader'
import Counter from '../components/Counter'

function About() {
  const [profile, setProfile] = useState(null)
  const [education, setEducation] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(function() {
    var fetchData = async function() {
      try {
        setLoading(true)
        var profileRes = await getProfile()
        setProfile(profileRes.data)
        var eduRes = await getEducation()
        setEducation(eduRes.data)
      } catch(err) {
        setError('Failed to load data. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner message="Loading about page..." />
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

  var infoItems = [
    { label: 'Full Name', value: profile ? profile.full_name : 'Mohammed Muzammil', color: '#22d3ee' },
    { label: 'Location', value: profile ? profile.location : 'Hyderabad, India', color: '#a78bfa' },
    { label: 'Email', value: profile ? profile.email : 'muzammilknl1@gmail.com', color: '#f59e0b' },
    { label: 'Phone', value: profile ? profile.phone : '+91-9948447501', color: '#10b981' },
    { label: 'Experience', value: (profile ? profile.years_experience : 6) + '+ Years', color: '#ef4444' },
    { label: 'Availability', value: 'Available Now', color: '#22c55e' },
  ]

  var whyItems = [
    { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: '#22d3ee', title: 'Practical Approach', desc: 'Every concept taught with real-world examples, live coding and hands-on projects, not just theory.' },
    { icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', color: '#a78bfa', title: 'Personalised Mentorship', desc: 'One-on-one guidance and project support to help each learner grow at their own pace.' },
    { icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: '#f59e0b', title: 'Career Focused', desc: 'Training aligned with industry requirements, helping students land jobs and freelance opportunities faster.' },
    { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: '#10b981', title: 'Always Up-to-Date', desc: 'Curriculum regularly updated to reflect the latest Python tools and industry best practices.' },
    { icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z', color: '#ef4444', title: '100% Completion Rate', desc: 'Recognised for consistently achieving high student satisfaction and 100% course completion rate.' },
    { icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064', color: '#2563eb', title: 'Online and Offline', desc: 'Delivered training both in-person in Hyderabad and online, reaching students across India.' },
  ]

  return (
    <div>

      {/* PAGE HERO */}
      <section className="pt-32 pb-16 relative overflow-hidden grid-bg">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #2563eb, transparent)', filter: 'blur(60px)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <span className="section-tag">Get To Know Me</span>
            <h1 className="section-title">
              About <span className="gradient-text">Me</span>
            </h1>
            <div className="section-divider"></div>
            <p className="section-subtitle">
              Passionate educator and developer on a mission to make Python accessible to everyone
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left - Profile Image */}
            <div className="flex justify-center">
              <div className="relative" style={{ width: '380px', height: '440px' }}>

                <div className="absolute rounded-3xl overflow-hidden" style={{ inset: '0', border: '2px solid rgba(37,99,235,0.3)', zIndex: 5 }}>
                  {profile && profile.profile_image_url ? (
                    <img src={profile.profile_image_url} alt={profile ? profile.full_name : 'Profile'} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ background: '#1e293b' }}>
                      <span className="text-6xl font-black gradient-text">MM</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0" style={{ height: '120px', background: 'linear-gradient(to top, rgba(15,23,42,0.9), transparent)' }} />
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <div className="text-white font-black text-lg">{profile ? profile.full_name : 'Mohammed Muzammil'}</div>
                    <div className="text-cyan-400 text-sm font-semibold">{profile ? profile.title : 'Python Developer and Trainer'}</div>
                  </div>
                </div>

                {/* Experience badge */}
                <div className="absolute flex flex-col items-center justify-center rounded-2xl shadow-xl" style={{ bottom: '-15px', right: '-15px', width: '90px', height: '90px', background: 'linear-gradient(135deg, #2563eb, #7c3aed)', zIndex: 20, boxShadow: '0 8px 30px rgba(37,99,235,0.5)' }}>
                  <div className="text-white font-black text-2xl leading-none">6+</div>
                  <div className="text-blue-200 text-xs font-semibold mt-1">Years Exp.</div>
                </div>

                {/* Decorative corner */}
                <div className="absolute rounded-3xl" style={{ top: '-8px', left: '-8px', right: '8px', bottom: '8px', border: '2px solid rgba(37,99,235,0.15)', zIndex: 0 }} />

              </div>
            </div>

            {/* Right - Content */}
            <div>

              <span className="section-tag">Who I Am</span>
              <h2 className="text-3xl font-black text-white mb-2">Mohammed Muzammil</h2>
              <p className="text-cyan-400 font-semibold text-lg mb-6">Python Developer and Professional Trainer</p>

              <p className="text-slate-400 leading-relaxed mb-4">
                I am a highly passionate and dedicated Python Developer and Trainer based in Hyderabad, India.
                With over <strong className="text-white">6 years of experience</strong> at Al-Ansar Academy, I have
                trained <strong className="text-white">500+ students</strong> ranging from complete beginners to
                working professionals, helping them build real-world Python applications and advance their careers.
              </p>

              <p className="text-slate-400 leading-relaxed mb-8">
                My teaching approach combines <strong className="text-white">theory with hands-on practice</strong> through
                interactive workshops, hackathons, and real-world projects. I hold a{' '}
                <strong className="text-white">Master of Technology from JNTUH</strong> and continuously stay updated
                with the latest advancements in Python and related technologies.
              </p>

              {/* Personal Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {infoItems.map(function(item) {
                  return (
                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }}></div>
                      <div>
                        <div className="text-slate-500 text-xs uppercase tracking-wider">{item.label}</div>
                        <div className="text-white text-sm font-semibold">{item.value}</div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Hire Me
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
                {profile && profile.github_url && (
                  <a href={profile.github_url} target="_blank" rel="noreferrer" className="btn-outline">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', color: '#2563eb', target: profile ? profile.years_experience : 6, suffix: '+', label: 'Years Experience' },
              { icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', color: '#7c3aed', target: profile ? profile.students_trained : 500, suffix: '+', label: 'Students Trained' },
              { icon: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18', color: '#06b6d4', target: profile ? profile.projects_completed : 50, suffix: '+', label: 'Projects Completed' },
              { icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z', color: '#10b981', target: profile ? profile.completion_rate : 100, suffix: '%', label: 'Completion Rate' },
            ].map(function(stat) {
              return (
                <div key={stat.label} className="text-center p-6 rounded-2xl card">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: stat.color + '20', border: '1px solid ' + stat.color + '40' }}>
                    <svg width="22" height="22" fill="none" stroke={stat.color} strokeWidth="2" viewBox="0 0 24 24">
                      <path d={stat.icon} />
                    </svg>
                  </div>
                  <div className="text-3xl font-black gradient-text mb-1">
                    <Counter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* EDUCATION TIMELINE */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="Academic Background"
            title="My"
            highlight="Education"
            subtitle="Strong academic foundation powering real-world expertise"
          />

          <div className="max-w-3xl mx-auto">
            <div className="relative">

              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ background: 'linear-gradient(to bottom, transparent, #2563eb, #7c3aed, transparent)' }} />

              <div className="space-y-8">
                {education.length > 0 ? education.map(function(edu, index) {
                  return (
                    <div key={edu.id} className="relative flex gap-6">
                      {/* Dot */}
                      <div className="relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center z-10" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 0 4px #0f172a, 0 0 0 6px rgba(37,99,235,0.3)' }}>
                        <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M12 14l9-5-9-5-9 5 9 5z" />
                          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        </svg>
                      </div>
                      {/* Content */}
                      <div className="flex-1 card">
                        <div className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.3)', color: '#22d3ee' }}>
                          {edu.year_start} - {edu.year_end}
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">{edu.degree}</h4>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M12 14l9-5-9-5-9 5 9 5z" />
                          </svg>
                          {edu.institution}
                        </div>
                        {edu.description && (
                          <p className="text-slate-500 text-sm mt-2">{edu.description}</p>
                        )}
                      </div>
                    </div>
                  )
                }) : (
                  <div>
                    <div className="relative flex gap-6">
                      <div className="relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center z-10" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 0 4px #0f172a, 0 0 0 6px rgba(37,99,235,0.3)' }}>
                        <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        </svg>
                      </div>
                      <div className="flex-1 card">
                        <div className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.3)', color: '#22d3ee' }}>
                          2011 - 2013
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">Master of Technology (M.Tech)</h4>
                        <div className="text-slate-400 text-sm">JNTUH - Jawaharlal Nehru Technological University Hyderabad</div>
                      </div>
                    </div>
                    <div className="relative flex gap-6 mt-8">
                      <div className="relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center z-10" style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)', boxShadow: '0 0 0 4px #0f172a, 0 0 0 6px rgba(124,58,237,0.3)' }}>
                        <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        </svg>
                      </div>
                      <div className="flex-1 card">
                        <div className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa' }}>
                          2005 - 2009
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">Bachelor of Technology (B.Tech)</h4>
                        <div className="text-slate-400 text-sm">JNTUA - Jawaharlal Nehru Technological University Anantapur</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className="py-24 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <SectionHeader
            tag="Why Choose Me"
            title="What Makes Me"
            highlight="Different"
            subtitle="Beyond technical skills, I bring these qualities to every engagement"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyItems.map(function(item) {
              return (
                <div key={item.title} className="card">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: item.color + '20', border: '1px solid ' + item.color + '40' }}>
                    <svg width="22" height="22" fill="none" stroke={item.color} strokeWidth="2" viewBox="0 0 24 24">
                      <path d={item.icon} />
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
      <section className="py-20 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="card p-12">
            <h3 className="text-3xl font-black text-white mb-4">
              Ready to Work <span className="gradient-text">Together?</span>
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Whether you need Python training or want to discuss a project, I am just a message away!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Get In Touch
              </Link>
              <Link to="/skills" className="btn-outline">
                View My Skills
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default About
