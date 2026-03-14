import React from 'react'

function ResourceCard({ cards }) {
  return (
    <div className="container">
      {cards.map((card) => (
        <div className="card" key={card.title}>
          <div className="card-header">
            <div className="card-title">{card.title}</div>
          </div>

          <ul className="links-list">
            {card.links.map((resource) => (
              <li key={resource.href}>
                <span className="bullet" />
                <span>
                  {resource.text}{' '}
                  <a
                    href={resource.href}
                    target={resource.newTab ? '_blank' : undefined}
                    rel={resource.newTab ? 'noopener noreferrer' : undefined}
                  >
                    {resource.label}
                  </a>
                </span>
              </li>
            ))}
          </ul>

          {card.video ? (
            <div className="media-block">
              <h3 className="media-title">{card.video.title}</h3>
              <video className="resource-video" controls preload="metadata">
                <source src={card.video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export default ResourceCard
