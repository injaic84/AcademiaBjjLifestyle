import React from 'react'
import { BIO } from '../data/Data'

const Bio = () => {
  return (
    <>
        <div className="story-grid">
            <p>{BIO.info.profile}</p>
        </div>
    </>
  )
}

export default Bio