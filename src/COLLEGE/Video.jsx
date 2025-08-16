import React, { useRef } from 'react';
import hihello from '../assets/hihello.mp4'
import './video.css'
const Video = ({playset ,setPlayset}) => {

const player=useRef(null);

const closePlayer=(event)=>{
  if(event.target === player.current){
    setPlayset(false);
  }
}



  return (
    <div className={`videoplay ${playset? '' : 'hide'}`} ref={player} onClick={closePlayer}>
      <video src={hihello} autoPlay muted controls></video>
    </div>
  );
}
export default Video;
