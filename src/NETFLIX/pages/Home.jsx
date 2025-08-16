import React from 'react';
import Navbar from '../components/Navbar.jsx'
import Titlecard from '../components/Titlecard.jsx';
import hero_banner from '../../netflixphoto/hero_banner.jpg'
import hero_title from '../../netflixphoto/hero_title.png'
import play_icon from '../../netflixphoto/play_icon.png'
import info_icon from '../../netflixphoto/info_icon.png'
import './Home.css'
import Footer from '../components/Footer.jsx';
const Home = () => {
  return (
    <div className='home'>
    <Navbar/>
    <div className="hero">
      <img src={hero_banner} className='banner-img'/>
      <div className="hero-caption">
        <img src={hero_title} className='caption-img'/>
        <p>hi hello</p>
        <div className="hero-btn">
          <button className='btn'><img src={play_icon} />Play</button>
          <button className='btn dark-btn'><img src={info_icon} />More Info</button>
        </div>
        <Titlecard />
      </div>
    </div>
    <div className="more-cards">
      <Titlecard title={"Top rated movies"} category={"top_rated"}/>
      <Titlecard title={"Popular on Netflix"} category={"popular"}/>
      <Titlecard title={"Upcoming movies"} category={"upcoming"}/>
      <Titlecard title={"Now playing movies"} category={"now_playing"}/>
    </div>
    <Footer/>
    </div>
  );
}

export default Home;
