import React from 'react'
//css
import './Affiliations.css'

//js
import { GYM } from '../data/Data';

//components

//MUI
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';

const Affiliations = () => {
  return (
    <div className="affiliation-container">
      <h2>Our Affiliated Gyms</h2>
      <div className="gym-grid">
        {GYM.map((gym)=>(
          <div key={gym.id} className="gym-item">
            <Grid>
              <Card className="gym-card">
                <a href={gym.link} target="_blank" >
                  <img src={gym.src} alt={gym.alt}  />
                  <figcaption>{gym.caption}</figcaption>
                </a>
              </Card>
            </Grid>
          </div> 
        ))}
      </div>
    </div>
  )
}

export default Affiliations