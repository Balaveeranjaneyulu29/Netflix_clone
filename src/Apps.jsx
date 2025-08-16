import React, { useEffect } from 'react';
import Home from './NETFLIX/pages/Home.jsx'
import { Routes,Route, useNavigate } from 'react-router-dom';
import Login from './NETFLIX/pages/Login.jsx'
import Player from './NETFLIX/pages/Player.jsx';
import { onAuthStateChanged} from 'firebase/auth';
import { auth } from './firebase';
const Apps = () => {
   
  const navigate=useNavigate();

  useEffect(()=>{
    onAuthStateChanged(auth,async(user)=>{
      if(user){
        console.log("Logged In");
        navigate('/');
      }
      else{
        console.log("logged out");
      }
    })
  },[])

  return (
      <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:id' element={<Player/>}/>
      </Routes>
    </div>
  );
}

export default Apps;
