import React from 'react'
const resourceLinks = [
  {
    text: 'Step 1: Create your n8n account (template):',
    label: 'Create account',
    href: 'https://n8n.io/',
  },
  {
    text: 'Step 2: Watch the full setup guide:',
    label: 'Click here to watch',
    href: '/WhatsApp%20Video%202026-03-02%20at%2014.44.09.mp4',
  },
  {
    text: 'Step 3: Import the n8n JSON file:',
    label: 'Click here to import',
    href: 'https://docs.google.com/document/d/1VN7rWqVuK2FOcqb8cile3Bz7wc2ytCVnOqhSEqBu_ZA/edit?tab=t.0',
  },
  // {
  //   text: 'Try CrispAI here:',
  //   label: 'Click here',
  //   href: 'https://marketplace.crispai.ca/',
  // },
  // {
  //   text: 'LinkedIn Post Video for quick walkthrough:',
  //   label: 'Click here to watch',
  //   href: '#',
  // },
]

function ResourceCard() {
  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          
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
            <a href="https://marketplace.crispai.ca/" className="preview-cta">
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
