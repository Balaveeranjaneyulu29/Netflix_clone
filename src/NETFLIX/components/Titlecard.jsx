import React,{useEffect, useRef, useState} from 'react';
import './Titlecard.css'
import cards_data from '../../netflixphoto/cards/Cards_data'
import { Link } from 'react-router-dom';


const Titlecard = ({title,category}) => {
  const cardsRef=useRef();
  const [apidata,setApidata]=useState([]);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZWE1NzVlNDAyMzBlY2EyMjRhYTk0OGRmM2JiZjg1NiIsIm5iZiI6MTc0MzUyNDQ4NS4zMjksInN1YiI6IjY3ZWMxMjg1MzBhYmQ0MWZhOTQyYjBhMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xxnznFQcwcsHQuWCIqq6BQZSXNeuAsWZhv-nshZaB9M'
    }
  };
  const handleWheel=(event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft+=event.deltaY;
  }

  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(response => response.json())
    .then(response => {
      console.log(response.results); // Debug: log the results
      setApidata(response.results); // Store the fetched data
    })
    .catch(err => console.error(err)); // Handle errors
      
  },[])




  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>

      {apidata.length>0?
      apidata.map((card,index)=>{
        return <Link to={`/player/${card.id}`}><div className='card' key={index}>
                <img
        src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}/>
                <p>{card.title}</p>
               </div></Link>
      })
      :
      cards_data.map((card,index)=>{
        return <Link to={`/player/${card.id}`}><div className='card' key={index}>
          <img src={card.image}/>
          <p>{card.name}</p>
        </div></Link>
      })
    }
    </div>
   
    </div>
  );
}

export default Titlecard;
