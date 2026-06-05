import React, { useEffect, useRef, useState } from 'react'
import './Titlecard.css'
// import movieCards from './Card'
import { Link } from 'react-router-dom';
const Titlecard = ({title,category}) => {  
  const [Apidata, setApiData]=useState([]);
   const cardRef = useRef();
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNDhkODkwY2Q0YWExMDVmMjA2MjgwMmYwMjU2MTlhNSIsIm5iZiI6MTc1MzUyNzg0MC45MTgwMDAyLCJzdWIiOiI2ODg0YjYyMDRhMjdlNTQyYWVkOWFjYzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hb0lcga3MNYug00LqB_uHnuatKI8z4BC_Z3Jvo1YGOE'
  }
  };
 
  const controlWheel =(event)=>{
    event.preventDefault();
    cardRef.current.scrollLeft += event.deltaY;
  }


  useEffect( ()=>{
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res =>    setApiData(res.results) )
  .catch(err => console.error(err));
  // const cardRef = useRef();
   const cardElement = cardRef.current;
    if (cardElement) {
      cardElement.addEventListener('wheel', controlWheel);
    }

    return () => {
      if (cardElement) {
        cardElement.removeEventListener('wheel', controlWheel);
      }
    };

    // cardRef.current.addEventListener('wheel',controlWheel);
  },[])
  return (
    
      <div className='Title-card'> 
         <h2>{title?title:"Popular on Netflix"}</h2>
        <div className="card-list" ref={cardRef}>
               {
                 Apidata.map((eachcard,index) => {
                  return <Link to={`/player/${eachcard.id}`} className='card' key={index}>
                         <img src={
                          // "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1"
                          `https://image.tmdb.org/t/p/w500`+eachcard.backdrop_path
                          }  />
                       <p >{eachcard.original_title}</p>
                  </Link>
            })
        }
        </div>

    </div>

  )
}

export default Titlecard;