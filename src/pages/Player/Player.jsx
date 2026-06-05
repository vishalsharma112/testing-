import React, { useEffect, useState } from 'react'
import './Player.css'
import back from '../../assets/logos/back.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const {id} =useParams(); 
  const navigate =useNavigate(); 
const[Apidata,setApiData]= useState({
    name:"",
    key:"",
    published_at:"",
    type:""
})  
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNDhkODkwY2Q0YWExMDVmMjA2MjgwMmYwMjU2MTlhNSIsIm5iZiI6MTc1MzUyNzg0MC45MTgwMDAyLCJzdWIiOiI2ODg0YjYyMDRhMjdlNTQyYWVkOWFjYzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hb0lcga3MNYug00LqB_uHnuatKI8z4BC_Z3Jvo1YGOE'
  }
};
useEffect( ()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])


  return (
    <div className='player'>
      <img src={back} alt="" onClick={()=> navigate(-2)}/>
      <iframe src={`https://www.youtube.com/embed/${Apidata.key}` }
      frameborder="0" height='90%' width='90%' allowFullScreen
      title='trailer'>
      </iframe>

      <div className="playerinfo">
        <p> {Apidata.published_at.slice(0,10)}</p>
        <p>{Apidata.name}</p>
        <p>{Apidata.type}</p>
      </div>

    </div>
  )
}

export default Player