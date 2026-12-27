import React from 'react'
import { HERO } from '../data/Data'

const Hero = () => {
  return (
    <>
     <img src= {HERO.Team.src} alt= {HERO.Team.title} />
    </>
  )
}

export default Hero