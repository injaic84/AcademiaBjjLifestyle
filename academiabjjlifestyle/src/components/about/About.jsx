import React from 'react'

//COMPONENTS
import Hero from '../../Hero'
import Bio from './components/Bio';
import Carousel from './components/Carousel';

//JS
import { HERO } from './data/Data';
//css
import './About.css'

const About = () => {
 return (
    <>
      <div className='about-container'>
        <h2>Lucio Sergio Dos Santos</h2>
      </div>
      <section className='hero-grid'>
        <ul>
          <Hero
          image={HERO.lucio.src} 
          />
          <Hero
          image={HERO.submission.src} 
          />
          <Hero
          image={HERO.competition.src} 
          />
        </ul>
      </section>
      <div className='story-grid'>
          <Bio />        
      </div>
      <section className='our-staff'>
            <div className='our-team'>
              <h2>Our Coaching Team</h2>
              <Carousel />
            </div>
      </section>    
    </>
  )
}

export default About