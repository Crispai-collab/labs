import React from 'react'
import Header from './resources/Header'
import Hero from './resources/Hero'
import ResourceCard from './resources/ResourceCard'
import Footer from './resources/Footer'
import './resources/resources.css'

function ResourcesPage({ heroTag, heroTitle, heroSubtitle, cards, showNav = true }) {
  return (
    <>
      <Header showNav={showNav} />
      <Hero tag={heroTag} title={heroTitle} subtitle={heroSubtitle} />
      <ResourceCard cards={cards} />
      <Footer />
    </>
  )
}

export default ResourcesPage
