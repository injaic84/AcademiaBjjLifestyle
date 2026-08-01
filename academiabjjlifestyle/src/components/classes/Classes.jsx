import React from 'react'
//components
import TabButton from './components/TabButton';
import Hero from '../../Hero'
//hooks
import { useState } from 'react';

//css
import './Classes.css'
import '../../assets/css/App.css'
//js
import { CLASS_INFO } from './data/Data';
import { CLASS_HERO } from './data/Data';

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
    <section className='hero-grid'>
      <ul>
        <Hero
        image={CLASS_HERO.Kids.src} 
        />
        <Hero
        image={CLASS_HERO.Beginners.src} 
        />
        <Hero
        image={CLASS_HERO.Ladies.src} 
        />
      </ul>
    </section>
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