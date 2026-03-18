import React from 'react'

function ResourceCard({ cards }) {
  const renderLink = (resource) => (
    <li
      key={resource.key ?? resource.href}
      className={resource.dividerBefore ? 'link-item link-item-divider' : 'link-item'}
    >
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
  )

  const renderVideo = (video, key) => (
    <div
      className={video.noDividerTop ? 'media-block media-block-no-divider' : 'media-block'}
      key={key ?? video.src}
    >
      <h3 className="media-title">{video.title}</h3>
      <video className="resource-video" controls preload="metadata">
        <source src={video.src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )

  const renderSeparator = (key) => <div className="content-separator" key={key} />

  return (
    <div className="container">
      {cards.map((card) => (
        <div className="card" key={card.title}>
          <div className="card-header">
            <div className="card-title">{card.title}</div>
          </div>

          {card.items ? (
            card.items.map((item, index) => {
              if (item.type === 'separator') {
                return renderSeparator(`${card.title}-separator-${index}`)
              }

              if (item.type === 'video') {
                return renderVideo(item, `${card.title}-video-${index}`)
              }

              return (
                <ul className="links-list" key={`${card.title}-links-${index}`}>
                  {renderLink(item)}
                </ul>
              )
            })
          ) : (
            <>
              <ul className="links-list">
                {card.links.map((resource) => renderLink(resource))}
              </ul>

              {card.video ? renderVideo(card.video) : null}
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default ResourceCard
