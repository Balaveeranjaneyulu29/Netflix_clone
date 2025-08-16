import React from 'react';
import './hero.css'
import dark_arrow from '../assets/dark-arrow.png'
const Hero = () => {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>HI students</h1>
        <p>this is about the school or college information which will give  you awsome exoperience to how to access college facilities in this website</p>
        <button className='btn'>Explore<img src={dark_arrow}/></button>
      </div>
    </div>
  );
}

export default Hero;
