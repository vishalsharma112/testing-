import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logos/netflix.png'   
import search from '../../assets/logos/search.png'
import user from '../../assets/logos/user.png'
import dropdown from '../../assets/logos/drop_down.png'
import bell from '../../assets/logos/bell.png'
import { logout } from '../../firebase'

const Navbar = () => {
  const navref = useRef();
  useEffect ( ()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY >= 80)
      {
        navref.current.classList.add('nav-dark');
      }else{
         navref.current.classList.remove('nav-dark');
      }
    })
  },[])
  return (
    <div  ref={navref}  className='Navbar'>
        
       <div className="nav_left">
         <img src={logo} alt="netflix logo" className='logo' />
         <ol className='ol'>
            <li className='nav_list'>Home</li>
            <li className='nav_list'>Tv Show</li>
            <li className='nav_list'>Movie</li>
            <li className='nav_list'> New & Popular</li>
            <li className='nav_list'>My List</li>   
            <li className='nav_list'>Browse By Language</li>
        </ol> 
       </div>

       <div className="nav_right">
            <img src={search} alt="" />
            <p>Children </p>
            <img src={bell} alt="" />
            <div className='navbar_profile'>
                <img src={user} alt="profile" />
                <img src={dropdown} alt="" />
                <div className='dropdown'> 
                  <p onClick={() =>{ logout()}}>  Sign Out Of Netflix</p>
                </div>
            </div>
       </div>
    </div>
  )
}

export default Navbar 