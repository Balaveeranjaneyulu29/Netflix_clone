import React from 'react';
import './about.css'
import about_img from '../assets/about.png'
import play_icon from '../assets/play-icon.png'
const About = ({setPlayset}) => {
  return (
    <div className='about'>
      <div className='about-left'>
        <img src={about_img} className='about-img'/>
        <img src={play_icon} className='play-icon' onClick={()=>{setPlayset(true)}}/>
      </div>
      <div className='about-right'>
        <h1>ABOUT UNIVERSITY
        </h1>
        <h2>Nurturing Tomorrows leaders today</h2>
        <p></p>
        <p></p>
        <p></p>
      </div>
    </div>
  );
}

export default About;
