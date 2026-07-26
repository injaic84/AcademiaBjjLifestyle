import React from 'react'
//components
import TabButton from './components/TabButton';
//hooks
import { useState } from 'react';
// Material UI
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
//css
import './Classes.css'
//js
import { CLASS_INFO } from './data/Data';

const Classes = () => {
  const [selectedTab, setSelectedTab] = useState(); // Default to 'Beginners'
    function handleSelect(SelectedButton) {
        // selectedButton => 'Beginners', 'Advanced', 'Kids'
        setSelectedTab(SelectedButton); // Update the state with the selected tab
        // Logic to switch tabs based on the label
        console.log(selectedTab)
    }

    let tabContainer = <p>Select the Topic</p>;

    if (selectedTab) {
      tabContainer = (
    <div id="tab-container">
      <h2>{CLASS_INFO[selectedTab].name}</h2>
      <p>{CLASS_INFO[selectedTab].description}</p>
        <h3>Instructor:</h3>
      <p>{CLASS_INFO[selectedTab].instructor}</p>
    </div>
      )
    }

  return (
    <>
       <div className='class-container'>
        <h2>Our classes</h2>
      </div>
    <Grid className='about-grid' container spacing={2.0} alignItems="center" justifyContent="center">
          <Grid item>
            <img
              src="./src/assets/images/Kids/AntSparring.jpg"
              alt="Lucio Sergio"
              style={{ 
                width: 300, 
                height: 400, 
                objectFit: 'cover', 
              }}
            />
          </Grid>
          <Grid item>
            <img
              src="./src/assets/images/manchester/Aleandro.jpg"
              alt="Lucio Sergio"
              style={{ 
                width: 300, 
                height: 400, 
                objectFit: 'cover' 
              }}
            />
          </Grid>  
          <Grid item>
            <img
              src="./src/assets/images/manchester/ManOsv.jpg"
              alt="Euro Thurs"
              style={{ 
                width: 300, 
                height: 400, 
                objectFit: 'cover' 
              }}
            />
          </Grid>
      </Grid>
<section id='tab-classes'>
  <menu >
    <TabButton label="Beginners" onSelect={() => handleSelect('Beginners')} />
    <TabButton label="Advanced" onSelect={() => handleSelect('Advanced')} />
    <TabButton label="Kids" onSelect={() => handleSelect('Kids')} />
    <TabButton label="Ladies" onSelect={() => handleSelect('Ladies')} />
    <TabButton label="Sparring" onSelect={() => handleSelect('Sparring')} />
  </menu>
  {tabContainer}
</section>
    </> 
  )
}

export default Classes