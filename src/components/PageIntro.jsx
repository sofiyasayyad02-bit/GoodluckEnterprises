function PageIntro({ eyebrow, title, copy, light = false }) {
  return (
    <header className={`page-intro${light ? ' page-intro-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {copy && <p>{copy}</p>}
    </header>
  )
}

export default PageIntro