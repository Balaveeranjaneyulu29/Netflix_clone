import React, { useState } from 'react'
import Nav from './COLLEGE/Nav.jsx'
import Hero from './COLLEGE/Hero.jsx'
import Program from './COLLEGE/Program.jsx'
import Title from './COLLEGE/Title.jsx'
import About from './COLLEGE/About.jsx'
import Campus from './COLLEGE/Campus.jsx'
import Testmon from './COLLEGE/Testmon.jsx'
import Contact from './COLLEGE/Contact.jsx'
import Footer from './COLLEGE/Footer.jsx'
import Video from './COLLEGE/Video.jsx'
const App = () => {

const [playset,setPlayset]=useState(false);


  return (
    <div>
      <Nav/>
      <Hero/>
      <div className='container'>
      <Title hisub='our programs' title='what we offter'/>
      <Program/>
      <About setPlayset={setPlayset}/>
      <Title hisub='our profile' title='gallery'/>
      <Campus/>
      <Title hisub='TESTIMONIALS' title='what a student says'/>
      <Testmon/>
      <Title hisub='contact us' title='Get in touch'/>
      <Contact/>
      <Footer/>
      </div>
      <Video playset={playset} setPlayset={setPlayset}/>
    </div>
  )
}

export default App

