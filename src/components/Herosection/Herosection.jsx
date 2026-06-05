import React from 'react'
import './Herosection.css'
import Footer from '../Footer/Footer'
import hero_image from '../../assets/images/hero.jpg'
import hero_caption from '../../assets/images/hero_footer1.png'
import play_btn from '../../assets/logos/play-button.png'
import info_btn from '../../assets/logos/info.png'
import Titlecard from '../Titlecard/Titlecard'
const Herosection = () => {
  return (


    <div>
        <div className='hero'>
            <img src={hero_image} className='hero_banner'/>
            <div className="hero_caption">
                <img src={hero_caption} className='caption_img' />
                <p className='caption'>Discovering his ties to a secret ancient order, a young man living in modern Istanbul embarks on a quest to save the city from an immortal enemy.</p>  
          
                <div className="hero_btn">
                    <button className='btn'>
                        <img src={play_btn} alt="" />
                        Play 
                    </button>
                    <button className='btn dark_btn'>
                        <img src={info_btn}  />
                        More info
                    </button>         
                </div>

              
                  <Titlecard/>
            </div> 
        </div> 

       <div className="more-cards">
             <Titlecard title={"Upcoming"} category={"upcoming"}/>
             <Titlecard title={"Top Rated"} category={"top_rated"}/>
             <Titlecard title={"Now Playing"} category={"now_playing"}/>
             <Titlecard title={"Popular"} category={"popular"}/>
         
             
       </div>
        <Footer/>
    </div>
          
    
  )
}

export default Herosection