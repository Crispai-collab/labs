import React from 'react'
const resourceLinks = [
  {
    text: "As promised, here's the video guide on how to setup CrispAI + n8n workflow:",
    label: 'Click here to watch',
    href: '#',
  },
  {
    text: "As promised, here's the n8n JSON file:",
    label: 'Click here to download',
    href: 'https://docs.google.com/document/d/1VN7rWqVuK2FOcqb8cile3Bz7wc2ytCVnOqhSEqBu_ZA/edit?tab=t.0',
  },
  {
    text: 'Try CrispAI here:',
    label: 'Click here',
    href: '#',
  },
  {
    text: 'LinkedIn Post Video for quick walkthrough:',
    label: 'Click here to watch',
    href: '#',
  },
]

function ResourceCard() {
  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <div className="card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </div>
          <div className="card-title">
            CrispAI <span>+ n8n</span>
          </div>
        </div>

        <ul className="links-list">
          {resourceLinks.map((resource) => (
            <li key={resource.text}>
              <span className="bullet" />
              <span>
                {resource.text} <a href={resource.href}>{resource.label}</a>
              </span>
            </li>
          ))}
        </ul>

        <div className="preview-wrap">
          <div className="preview-bar">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="preview-body">
            <span className="preview-badge">CrispAI</span>
            <h2>
              Limitless web data
              <br />
              infrastructure for <span>AI & BI</span>
            </h2>
            <p>Universal compatibility with all AI/ML workflows and data infrastructure</p>
            <a href="#" className="preview-cta">
              Get Started Free →
            </a>
          </div>
        </div>

        <p className="caption">
          <strong>CrispAI</strong> - Universal compatibility with all AI/ML workflows and data infrastructure
        </p>
      </div>
    </div>
  )
}

export default ResourceCard
