import React from 'react'
function Hero({ tag, title, subtitle }) {
  return (
    <section className="hero">
      <div className="hero-tag">{tag}</div>
      <h1>{title}</h1>
      <p className="hero-sub">{subtitle}</p>
    </section>
  )
}

export default Hero
