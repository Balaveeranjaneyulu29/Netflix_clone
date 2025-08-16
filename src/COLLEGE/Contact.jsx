import React from 'react';
import './contact.css'
import msg_icon from '../assets/msg-icon.png'
import mail_icon from '../assets/mail-icon.png'
import phone_icon from '../assets/phone-icon.png'
import location_icon from '../assets/location-icon.png'
import white_arrow from '../assets/white-arrow.png'
const Contact = () => {
  return (
    <div className='contact'>
      <div className='contact-col'>
        <h3>Send us a message<img src={msg_icon}/></h3>
        <p>Feel free to reach out through contact form or fond our contact</p>
        <ul>
            <li><img src={mail_icon}/>E-mail agress</li>
            <li><img src={phone_icon}/>Phone number</li>
            <li><img src={location_icon}/>Address location<br/>pincode</li>
        </ul>
      </div>
      <div className='contact-col'>
        <form>
          <label>Your Name</label>
          <input type='text' name='name' placeholder='Enter your name' required/>
          <lable>Phone number</lable> 
          <input type='tel' name='phone' placeholder='Enter your phone number' required/>
          <label>Message</label>
          <textarea  name='message' rows='6' color='20' placeholder='Enter a message'></textarea>
          <button type='submit' className='btn dark-btn'>Submit <img src={white_arrow}/></button>
        </form>
        <span>Sending</span>
      </div>
    </div>
  );
}

export default Contact;
