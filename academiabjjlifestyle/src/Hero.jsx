import React from 'react'


const Hero = ({image, title}) => {
  return (
    <>        
        <li>
            <img src={image} alt={title} />
        </li>
    </>
  )
}

export default Hero