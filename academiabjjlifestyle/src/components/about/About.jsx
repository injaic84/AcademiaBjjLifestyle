import React from 'react'
// Material UI
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
//components
import Carousel from './components/Carousel';

//css
import './About.css'

const About = () => {


  function AboutInfo(info){
    return (
     <div>
        <p>{info.description}</p>
     </div>
    )
  }
  return (
    <>
      <div className='about-container'>
        <h2>Lucio Sergio Dos Santos</h2>
      </div>
      <Grid className='about-grid' display={'flex'} container spacing={2.5} alignItems="center" justifyContent="center">
          <Grid item>
            <img
              src="./src/assets/images/competitions/LucioSergio.jpg"
              alt="Lucio Sergio"
            />
          </Grid>
          <Grid item>
            <img
              src="./src/assets/images/lucio/Triangle.jpg"
              alt="Lucio Sergio"
            />
          </Grid>  
          <Grid item>
            <img
              src="./src/assets/images/lucio/Euro-Thurs-02.jpg"
              alt="Euro Thurs"
            />
          </Grid>
      </Grid>
      <div className="story-grid">
        <AboutInfo
          description='A 3rd degree Black Belt with lineage from the renowned Gracie Barra Freguesia in Brazil.
Training is led by Professor Joelson Souza, known for his technical expertise and passion for teaching students of all levels.'
                />         
      </div>
      <section className='our-staff'>
            <div className="our-team">
              <h2>Our Coaching Team</h2>
              <Carousel />
            </div>
      </section>    
    </>
  )
}

export default About