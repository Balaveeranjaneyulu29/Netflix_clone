import React from 'react';
import './title.css'
const Title = ({hisub,title}) => {
  return (
    <div className='title'>
      <h2>{title}</h2>
      <p>{hisub}</p>
    </div>
  );
}

export default Title;
