import React from 'react';
import './Footer.css'
import youtube_icon from '../../netflixphoto/youtube_icon.png'
import instagram_icon from '../../netflixphoto/instagram_icon.png'
import twitter_icon from '../../netflixphoto/twitter_icon.png'
import facebook_icon from '../../netflixphoto/facebook_icon.png'
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={youtube_icon}/>
        <img src={instagram_icon}/>
        <img src={facebook_icon}/>
        <img src={twitter_icon}/>
      </div>
      <ul>
        <li>Audio Descriprion</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
         <li>Terms of Use</li>
         <li>Privacy</li>
         <li>Legal Notices</li>
         <li>Cookie Preferences</li>
      </ul>
      <p className='copyright-text'>@1997 netflix.com</p>
    </div>
  );
}

export default Footer;
