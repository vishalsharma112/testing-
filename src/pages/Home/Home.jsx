import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Herosection from '../../components/Herosection/Herosection'
import Morecards from '../../components/Cards/Morecards'
import './Home.css'
import Titlecard from '../../components/Titlecard/Titlecard'
const Home = () => {
  return (
    <div className='Home'>
      <Navbar />
      <Herosection className='hero1'/>
 
    </div>
  )
}

export default Home