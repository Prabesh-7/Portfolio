import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from '../src/sections/Hero'
import About from '../src/sections/About'
import Skills from '../src/sections/Skills'
import Projects from '../src/sections/Projects'
import Contact from '../src/sections/Contact'



export default function App() {
  return (


    <div>
          <Navbar/>
          <main>
            <Hero/>
            <About/>
            <Skills/>
            <Projects/>
            <Contact/>
          </main>
          <Footer/>
      
    </div>
  )
}
