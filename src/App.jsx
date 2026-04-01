import React from 'react'
import ResourcesPage from './components/ResourcesPage'
import Seo from './components/Seo'
import { getSeoForPath } from './seo'

function App() {
  const currentPath = window.location.pathname
  const seo = getSeoForPath(currentPath)
  const appointmentVideoSrc = '/appointment.mp4'
  const outboundVideoSrc = '/outbound.mp4'
  const emailVideoSrc = '/emailscrapper.mp4'
  const emailDemoVideoSrc = '/emailscrapper1.mp4'
  const businessIntelligenceVideoSrc = '/bussinessintelligence.mp4'

  const homeCards = [
    {
      title: 'Appointment Booking Agent',
      links: [
        {
          text: 'Open appointment booking page:',
          label: 'Go to Appointment Booking',
          href: '/appointmentbooking',
        },
      ],
    },
    {
      title: 'Email Scrapper',
      links: [
        {
          text: 'Open email scrapper page:',
          label: 'Go to Email Scrapper',
          href: '/emailscrapper',
        },
      ],
    },
    {
      title: 'Outbound Call Agent',
      links: [
        {
          text: 'Open outbound call agent page:',
          label: 'Go to Outbound Call Agent',
          href: '/outbound',
        },
      ],
    },
    {
      title: 'Business Intelligence Agent',
      links: [
        {
          text: 'Open business intelligence page:',
          label: 'Go to Business Intelligence',
          href: '/businessintelligence',
        },
      ],
    },
  ]

  const appointmentCards = [
    {
      title: 'Appointment Booking Agent',
      links: [
        {
          text: 'Step 1: Create your n8n account:',
          label: 'Create account',
          href: 'https://n8n.io/',
          newTab: true,
        },
        {
          text: 'Step 2: Click to view how to import:',
          label: 'Click here to Open',
          href: '/Pasted%20image.png',
          newTab: true,
        },
        {
          text: 'Step 3: Click here to import Json workflow:',
          label: 'Click here to import',
          href: 'https://forms.gle/tXoJ39kBs5ZMgiAz9',
          newTab: true,
        },
      ],
      video: {
        src: appointmentVideoSrc,
        title: 'Appointment Booking walkthrough',
      },
    },
  ]

  const outboundCards = [
    {
      title: 'Outbound Call Agent',
      links: [
        {
          text: 'Step 1: Create your n8n account:',
          label: 'Create account',
          href: 'https://n8n.io/',
          newTab: true,
        },
        {
          text: 'Step 2: Click here to view the import guide:',
          label: 'Click here to Open',
          href: '/Pasted%20image.png',
          newTab: true,
        },
        {
          text: 'Step 3: Click here to import the n8n JSON file:',
          label: 'Click here to import',
          href: 'https://forms.gle/PVcovHfMmF9kuR4g6',
          newTab: true,
        },
      ],
      video: {
        src: outboundVideoSrc,
        title: 'Outbound Call walkthrough',
      },
    },
  ]

  const emailCards = [
    {
      title: 'Email Scrapper',
      items: [
        {
          type: 'link',
          text: 'Step 1: Create your n8n account:',
          label: 'Create account',
          href: 'https://n8n.io/',
          newTab: true,
        },
        {
          type: 'link',
          text: 'Step 2: Click to view how to import:',
          label: 'Click here to Open',
          href: '/Pasted%20image.png',
          newTab: true,
        },
        {
          type: 'link',
          text: 'Step 3: Click here to import Json workflow:',
          label: 'Click here to import',
          href: 'https://forms.gle/q8Rv4A335TfEy4Uu7',
          newTab: true,
        },
        {
          type: 'video',
          src: emailDemoVideoSrc,
          title: 'Email Scrapper setup walkthrough',
        },
        {
          type: 'separator',
        },
        {
          type: 'link',
          text: 'Step 4: Specifficaly for you, Checkout CrispAI email scrapper:',
          label: 'Open Email Scrapper',
          href: 'https://emailscrapper.crispai.ca/',
          newTab: true,
        },
        {
          type: 'video',
          src: emailVideoSrc,
          title: 'CrispAI Email Scrapper walkthrough',
          noDividerTop: true,
        },
      ],
    },
  ]

  const businessIntelligenceCards = [
    {
      title: 'Business Intelligence Agent',
      links: [
        {
          text: 'Access the Business Intelligence page:',
          label: 'Open Business Intelligence Agent',
          href: 'https://businessintelligenceagent.crispai.ca/',
          newTab: true,
        },
      ],
      video: {
        src: businessIntelligenceVideoSrc,
        title: 'Business Intelligence walkthrough',
      },
    },
  ]

  const notFoundCards = [
    {
      title: 'Page Not Found',
      links: [
        {
          text: 'Return to your resources home:',
          label: 'Go Home',
          href: '/',
        },
      ],
    },
  ]

  if (currentPath === '/appointmentbooking') {
    return (
      <>
        <Seo {...seo} />
        <ResourcesPage
          heroTag="Appointment Booking"
          heroTitle="Appointment Booking Agent"
          heroSubtitle="All setup resources for your appointment booking workflow"
          cards={appointmentCards}
          showNav={false}
        />
      </>
    )
  }

  if (currentPath === '/emailscrapper') {
    return (
      <>
        <Seo {...seo} />
        <ResourcesPage
          heroTag="Email Scrapper"
          heroTitle="Email Scrapper"
          heroSubtitle="Dedicated page for your email scrapper workflow"
          cards={emailCards}
          showNav={false}
        />
      </>
    )
  }

  if (currentPath === '/outbound') {
    return (
      <>
        <Seo {...seo} />
        <ResourcesPage
          heroTag="Outbound Calls"
          heroTitle="Outbound Call Agent"
          heroSubtitle="Dedicated page for your outbound call workflow"
          cards={outboundCards}
          showNav={false}
        />
      </>
    )
  }

  if (currentPath === '/businessintelligence') {
    return (
      <>
        <Seo {...seo} />
        <ResourcesPage
          heroTag="Business Intelligence"
          heroTitle="Business Intelligence Agent"
          heroSubtitle="Access your BI page and walkthrough resources"
          cards={businessIntelligenceCards}
          showNav={false}
        />
      </>
    )
  }

  if (currentPath !== '/') {
    return (
      <>
        <Seo {...seo} />
        <ResourcesPage
          heroTag="Error"
          heroTitle="Route Not Found"
          heroSubtitle="Use the link below to return to your resource pages"
          cards={notFoundCards}
          showNav={false}
        />
      </>
    )
  }

  return (
    <>
      <Seo {...seo} />
      <ResourcesPage
        heroTag="Resources"
        heroTitle="CrispAI + n8n"
        heroSubtitle="Choose a resource page for appointment booking, email scrapper, outbound calls, or business intelligence"
        cards={homeCards}
        showNav={true}
      />
    </>
  )
}

export default App
