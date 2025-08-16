import React, { useEffect, useState } from 'react';
import './Player.css'
import back_arrow_icon from '../../netflixphoto/back_arrow_icon.png';
import {useNavigate, useParams} from 'react-router-dom'
const Player = () => {

  const {id}=useParams();
  const navigate=useNavigate();

  const [keydata,setKeydata]=useState({
    name:"",
    key:"",
    published_at:"",
    type:""

  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZWE1NzVlNDAyMzBlY2EyMjRhYTk0OGRmM2JiZjg1NiIsIm5iZiI6MTc0MzUyNDQ4NS4zMjksInN1YiI6IjY3ZWMxMjg1MzBhYmQ0MWZhOTQyYjBhMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xxnznFQcwcsHQuWCIqq6BQZSXNeuAsWZhv-nshZaB9M'
    }
  };
  
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res =>setKeydata(res.results[0]))
    .catch(err => console.error(err));
  },[])



  return (
    <div className='player'>
      <img src={back_arrow_icon} onClick={()=>{navigate(-1)}}/>
      <iframe width='90%' height='90%' 
      src={`https://www.youtube.com/embed/${keydata.key}`} title='trailer'
       frameBorder='0' allowFullScreen></iframe>
       <div className="player-info">
        <p>{keydata.published_at.slice(0,10)}</p>
        <p>{keydata.name}</p>
        <p>{keydata.type}</p>
       </div>
    </div>
  );
}

export default Player;
