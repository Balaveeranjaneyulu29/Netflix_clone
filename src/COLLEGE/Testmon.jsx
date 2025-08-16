import React, { useRef } from 'react';
import './testmon.css'
import next_icon from '../assets/next-icon.png'
import back_icon from '../assets/back-icon.png'
import user_1 from '../assets/user-1.png'
import user_2 from '../assets/user-2.png'
import user_3 from '../assets/user-3.png'
import user_4 from '../assets/user-4.png'


const Testmon = () => {

const slider=useRef();
let tx=0;
const slideForward=()=>{
if(tx>-50){
    tx-=25;
}
slider.current.style.transform=`translateX(${tx}%)`;
}
const slideBackward=()=>{
    if(tx<0){
        tx+=25;
    }
    slider.current.style.transform=`translateX(${tx}%)`;
}


  return (
    <div className='testmon'>
      <img src={next_icon} className='next-btn' onClick={slideForward}/>
      <img src={back_icon} className='back-btn' onClick={slideBackward}/>
      <div className='slider'>
        <ul ref={slider}>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_1}/>
                        <div>
                            <h3>roma</h3>
                            <span>Edusity is best to learn</span>
                        </div>
                    </div>
                    <p>
                        I gain lots of experiance and practical knowledge by 
                        styding in the edusity university it is best place learn things and do wonders.
                    </p>
                </div>
            </li>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_2}/>
                        <div>
                            <h3>Sameer</h3>
                            <span>Edusity has to change</span>
                        </div>
                    </div>
                    <p>
                       Edusity providing lots of practical knowlege but in this generation
                       that is not enought to succeed in this market you have to change according to the 
                       market conditions.
                    </p>
                </div>
            </li>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_3}/>
                        <div>
                            <h3>souji</h3>
                            <span>eduishi is best to learn</span>
                        </div>
                    </div>
                    <p>
                        flkjgj ;jflkdjf ;d;l jfjlgj fgjfdlgkjfgjlfgjlgjfkg   hfl
                        ggkhgl kfh;leo lkjjg lkj glkjh
                    </p>
                </div>
            </li>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_4}/>
                        <div>
                            <h3>Fouji</h3>
                            <span>eduishi is best to learn</span>
                        </div>
                    </div>
                    <p>
                        flkjgj ;jflkdjf ;d;l jfjlgj fgjfdlgkjfgjlfgjlgjfkg   hfl
                        ggkhgl kfh;leo lkjjg lkj glkjh
                    </p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  );
}

export default Testmon;
