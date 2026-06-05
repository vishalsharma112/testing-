import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logos/net.png'
import {login,signup} from '../../firebase'
import { useNavigate } from 'react-router-dom';
import logos from'../../assets/logos/gift.gif'
import Loader from '../../components/Loader/Loder'
const Login =() =>{
  const[SignState,setSignState]= useState("Sign in");
  const [name ,setName]=useState('');
  const [email ,setEmail]=useState('');
  const [password ,setPassword]=useState('');
  const [loading, setLoading]= useState(false);
  const navigate = useNavigate();

  const user_auth = async(event) =>{
    event.preventDefault();
    setLoading(true);
    try{
        if(SignState === "Sign in"){
          await login(email,password);
        }else{
          await signup(name,email,password);
        }
           setLoading(false);
          await navigate('/');
    }catch{
          setLoading(false);
          alert("error occur");
          console.error();
    }
     navigate('/');  
    setLoading(false);
  }


  return (
    loading? 
    // <div className="loding_spinner">
    //   <img src={logos} alt="" />
    // </div>:
    <Loader/>:
    // <Loader className='loader_m'/>:
    <div className='login'>
        <img src={logo} alt="" className='login-logo'/>

        <div className="login-form">
            <h1>{SignState}</h1>

            <form action="">
                 {SignState==="Sign up" ?<input type="text" placeholder="Your Name"  value={name}
                 onChange={(e) => { setName(e.target.value)}}/>
                 :<></>  }
               
                <input type="email" value={email} placeholder="Email"
                 onChange={(e) => { setEmail(e.target.value)}} />
                <input type="password" placeholder="Password" value={password} 
                 onChange={(e) => { setPassword(e.target.value)}}/>
                <button onClick={user_auth} type='sumbit'>{SignState}</button>

                <div className="form-help">
                    <div className="rember">
                          <input type="checkbox" />
                          <label htmlFor="">Rember Me</label>
                    </div>
                    <p>Need Help ?</p>
                </div>
            </form>  

            <div className="form-switch">
                { SignState==="Sign in"? 
                  <p>New to Netflix <span onClick={()=>{setSignState("Sign up")}}>Sign Up now</span></p>:
                 <p>Already have account ? <span onClick={()=>{setSignState("Sign in")}}>Sign In Now</span></p>
                }
    
            </div>

        </div>
    </div>
  ) 
}

export default Login




                