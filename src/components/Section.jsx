import React from 'react'
import Hero from './Hero.jsx'
import About from './About.jsx'
import Service from './Service.jsx'

const section = () => {
  return (
    <div className='section'>
      <Hero/>
      <About/>
      <div id="line-margin"></div>
      <Service/>
    </div>
  )
}

export default section
