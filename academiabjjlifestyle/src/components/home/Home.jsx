import React from 'react'
// CSS
import './Home.css'

const Home = () => {

   function AboutInfo(info){
    return (
     <div className='about-info'>
        <p>{info.title}</p>
        <p>{info.description}</p>
     </div>
    )
  }
  return (
    <>
      <div className='hero-container'>
        <img src="/src/assets/Images/manchester/ABL_ManchesterSC.jpg" alt="Academia BJJ Lifestyle Manchester" />
      </div>
      <div className="headline">
        <div className="home-grid-container">
          <div className="welcome-grid">
            <h1>Welcome to <br />Academia BJJ Lifestyle</h1>
            <AboutInfo
                  title='At Academia BJJ Lifestyle Brazilian Jiu-Jitsu'
                  description='We do not only focus on teaching jiu-jitsu to its students. 
                  It offers the benefits of sport lifestyle by providing through Gentle Art the skills needed to achieve your personal goals. 
                  Whenever a competitor or sports enthusiast, Academia BJJ Lifestyle will bring out the best in you in a friendly environment.'
                />
          </div>
          <div className="image-grid1"></div>
        </div>
        <div className="home-grid-container">
          <div className="image-grid2"></div>
          <div className="welcome-grid">
            <h2>Our Mission and Values</h2>
            <AboutInfo
                  title='Our Training Philosophy'
                  description='is to provide a safe, friendly, and clean environment for our students to learn and grow. 
                  We are dedicated to helping our students reach their full potential and achieve their goals. 
                  We believe that Brazilian Jiu-Jitsu is more than just a martial art, it is a way of life. 
                  We are committed to helping our students develop the skills, confidence, and discipline they need to succeed both on and off the mat.'
                />
          </div>
        </div>
      </div>
    </>   
  )
}

export default Home