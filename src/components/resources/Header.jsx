import React from 'react'
function Header({ showNav = true }) {
  const navItems = [
    { label: 'Appointment Booking', href: '/appointmentbooking' },
    { label: 'Email Scrapper', href: '/emailscrapper' },
    { label: 'Outbound Call Agent', href: '/outbound' },
    { label: 'Business Intelligence', href: '/businessintelligence' },
  ]
  const currentPath = window.location.pathname

  return (
    <header>
      <a className="logo-link" href="/" aria-label="CrispAI home">
        <img
          className="logo"
          src="https://crispai.ca/assets/image_1750147630662-UD9Yl7fX.png"
          alt="CrispAI logo"
        />
      </a>

      {showNav ? (
        <nav>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={currentPath === item.href ? 'active' : ''}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}

export default Header
