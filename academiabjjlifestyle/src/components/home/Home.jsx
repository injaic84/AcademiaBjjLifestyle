import React from 'react'
//COMPONENTS
import Hero from './compoonents/Hero'
import HomeInfo from './compoonents/HomeInfo'
// CSS
import './Home.css'


const Home = () => {

   
  return (
    <>
      <div className='hero-container'>
        <Hero />
      </div>
      <div className="headline">
        <HomeInfo />
      </div>
    </>   
  )
}

export default Home