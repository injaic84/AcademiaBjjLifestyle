import React from 'react'

//JS
import { HOMEPAGE } from '../data/Data'

const HomeInfo = () => {
  return (
    <>
      <div className="home-grid-container">
        <div className="welcome-grid">
          <h1>{HOMEPAGE.Welcome.title}</h1>
          <p>{HOMEPAGE.Welcome.description}</p>
        </div>
        <div className="image-grid1">
          <img src= {HOMEPAGE.Welcome.src} alt= {HOMEPAGE.Welcome.title} />
        </div>
      </div>
      <div className="home-grid-container">
        <div className="image-grid2">
          <img src= {HOMEPAGE.Mission.src} alt= {HOMEPAGE.Mission.title} />
        </div>
        <div className="welcome-grid">
          <h2>{HOMEPAGE.Mission.title}</h2>
          <p>{HOMEPAGE.Mission.description}</p>
        </div>
      </div>


    </>
  )
}

export default HomeInfo