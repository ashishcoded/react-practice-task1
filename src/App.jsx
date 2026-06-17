import React from 'react'
import Navbar from './components/Navbar.jsx'
import Section from './components/Section.jsx'
import Faq from './components/Faq.jsx'
import Investmentwrapper from './components/Investmentwrapper.jsx'
const App = () => {
  return (
    <div>
      <Navbar/>
      <Section/>
      <Faq/>
      <div id="line-margin"></div>
      <Investmentwrapper/>
    </div>
  )
}

export default App
