import React from 'react'
function Header() {
  //const navItems = ['Resources', 'Workflows', 'Community', 'Pricing']
  const navItems = ['Resources']

  return (
    <header>
      <a className="logo-link" href="#" aria-label="CrispAI home">
        <img
          className="logo"
          src="https://crispai.ca/assets/image_1750147630662-UD9Yl7fX.png"
          alt="CrispAI logo"
        />
      </a>

      <nav>
        {navItems.map((item) => (
          <a key={item} href="#">
            {item}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header
