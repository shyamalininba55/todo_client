import React, { useState } from 'react'
import ShamiiLogo from './Assets/ShamiiLogo.jpg'
import Me from './Assets/Me.jpg'
import food_video from './Assets/food_video.mp4';
import SplitText from "./SplitText";
const Home = () => {
  const [pic, setPic]=useState(ShamiiLogo)
  function changepic(){
    setPic(Me);
  }
  function back(){
    setPic(ShamiiLogo);
  }
  const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};
  return (
    <div className='Home'>
      <h1>
      <SplitText
  text="Shamii's World"
  className="text-2xl font-semibold text-center"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>
</h1>
      <video  src={food_video}
        autoplay
        loop
        muted
        playsInline
        className="vid">
      </video>
      <div>
      <img src={pic} alt="" onMouseEnter={changepic} onMouseLeave={back}/>
      </div>
    </div>
  
  )
}

export default Home