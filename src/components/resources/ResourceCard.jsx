import React from 'react'

const placeholders = [
  {
    title: 'Appointment Booking Agent',
    links: [
      {
        text: 'Step 1: Create your n8n account:',
        label: 'Create account',
        href: 'https://n8n.io/',
      },
      {
        text: 'Step 2: Watch demo:',
        label: 'Click here to watch',
        href: '/WhatsApp%20Video%202026-03-02%20at%2014.44.09.mp4',
      },
      {
        text: 'Step 3: View JSON import guide image:',
        label: 'Open guide image',
        href: '/Pasted%20image.png',
      },
      {
        text: 'Step 4: Import the n8n JSON file:',
        label: 'Click here to import',
        href: 'https://docs.google.com/document/d/1VN7rWqVuK2FOcqb8cile3Bz7wc2ytCVnOqhSEqBu_ZA/edit?tab=t.0',
      },
    ],
  },
  {
    title: 'Oubound Calls Agent',
    links: [
      {
        text: 'Step 1: Create your n8n account:',
        label: 'Create account',
        href: 'https://n8n.io/',
      },
      // {
      //   text: 'Step 2: Watch demo:',
      //   label: 'Click here to watch',
      //   href: '/WhatsApp%20Video%202026-03-02%20at%2014.44.09.mp4',
      // },
      {
        text: 'Step 2: View JSON import guide image:',
        label: 'Open guide image',
        href: '/Pasted%20image.png',
      },
      {
        text: 'Step 3: Import the n8n JSON file:',
        label: 'Click here to import',
        href: 'https://docs.google.com/document/d/1FY8RCAyc_yyWcWUqhCva4tRyUHo7oCEuHIi0t85MLKs/edit?tab=t.0',
      },
    ],
  },
  {
    title: 'Email Scrapper',
      links: [
      {
        text: 'Access the Email Scrapper tool:',
        label: 'Open Email Scrapper',
        href: 'https://emailscrapper.crispai.ca/',
      },
    ],
  },
  {
    title: 'Business Intelligence Agent',
    links: [
      {
        text: 'Access the Business Intelligence page:',
        label: 'Open Business Intelligence Agent',
        href: 'https://businessintelligenceagent.crispai.ca/',
      },
    ],
    video: {
      src: '/businessintelligence.mp4',
      title: 'Business Intelligence walkthrough',
    },
  },
]

function ResourceCard() {
  return (
    <div className="container">
      {placeholders.map((placeholder) => (
        <div className="card" key={placeholder.title}>
          <div className="card-header">
            <div className="card-title">{placeholder.title}</div>
          </div>

          <ul className="links-list">
            {placeholder.links.map((resource) => (
              <li key={resource.text}>
                <span className="bullet" />
                <span>
                  {resource.text}{' '}
                  <a href={resource.href} target="_blank" rel="noopener noreferrer">
                    {resource.label}
                  </a>
                </span>
              </li>
            ))}
          </ul>

          {placeholder.video ? (
            <div className="media-block">
              <h3 className="media-title">{placeholder.video.title}</h3>
              <video className="resource-video" controls preload="metadata">
                <source src={placeholder.video.src} type="video/mp4" />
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
