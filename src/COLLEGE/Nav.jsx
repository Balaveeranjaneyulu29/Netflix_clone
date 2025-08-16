import React, { useEffect, useState } from 'react';
import './navi.css';
import logo from '../assets/logo.png'
import menu_icon from '../assets/menu-icon.png'
import { Link } from 'react-scroll';

const Nav = () => {

  const [sticky,setSticky]=useState(false);
   useEffect(()=>{
    window.addEventListener('scroll',()=>{
      window.scrollY>610 ? setSticky(true):setSticky(false);
    })
   },[]);

   const [mobileMenu,setMobileMenu]=useState(false);

   const toggleMenu=()=>{
      mobileMenu? setMobileMenu(false):setMobileMenu(true);
   }

  return (
    <div>
      <nav className={`container ${sticky? 'dark-nav':''}`}>
        <img src={logo} alt='hi' className='logo'/>
        <ul className={mobileMenu? '' :'hide-mobile-menu'}>   
        <li><Link to='hero' smooth={true} offset={-260} duration={500}>Home</Link></li>
        <li><Link to='program'smooth={true} offset={-260} duration={500}>Program</Link></li>
        <li><Link to='about'smooth={true} offset={-160} duration={500}>About us</Link></li>
        <li><Link to='campus'smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li><Link to='testmon' smooth={true} offset={-260} duration={500}>Testmonials</Link></li>
        <li><Link to='contact'className='btn'smooth={true} offset={-260} duration={500}>contact</Link></li>
        </ul>
        <img src={menu_icon} className='menu-icon' onClick={toggleMenu}/>
      </nav>
    </div>
  );
}

export default Nav;
