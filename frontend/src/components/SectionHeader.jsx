function SectionHeader({ tag, title, highlight, subtitle }) {
  return (
    <div className="text-center mb-16">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">
        {title}{' '}
        <span className="gradient-text">{highlight}</span>
      </h2>
      <div className="section-divider"></div>
      {subtitle && (
        <p className="section-subtitle">{subtitle}</p>
      )}
    </div>
  )
}

export default SectionHeader
