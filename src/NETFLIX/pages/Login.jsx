import React, { useState } from 'react';
import './Login.css'
import logo from '../../netflixphoto/logo.png'
import {login, signup} from '../../firebase.js'
const Login = () => {

  const [signstate,setSignstate]=useState("Sign In");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const user_auth = async(event)=>{
    event.preventDefault();
    if(signstate==="Sign In"){
      await login(email,password);
    }else{
      await signup(name,email,password);
    }
    
  }


  return (
    <div className='login'>
      <img src={logo} className='login-logo'/>
      <div className="login-form">
        <h1 className='h11'>{signstate}</h1>
        <form >
          {signstate==="Sign Up"?
          <input value={name} onChange={(e)=>{setName(e.target.value)}} type='text' placeholder='Your name'/>:<></>}
          <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type='email' placeholder='email'/>
          <input value={password} onChange={(e)=>{setPassword(e.target.value)}} type='password' placeholder='Password'/>
          <button onClick={user_auth} type='submit'>{signstate}</button> 
          <div className="form-help">
            <div className="remember">
              <input type='checkbox'/>
              <label htmlFor=''>Remembeer me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
{signstate==="Sign In"?<p>New to Netflix?<span onClick={()=>{setSignstate("Sign Up")}}>Sign Up now </span></p>
:
<p>Already have account?<span onClick={()=>{setSignstate("Sign In")}}> Sign In now</span></p>
}

        </div>
      </div>
      
    </div>
  );
}

export default Login;
