import React from 'react'
import { useNavigate } from 'react-router-dom';
import './Login.css'
import { Button } from '@mui/material';

const Login = () => {
    const navigatehome=useNavigate();
    const navigatesignup=useNavigate();
    const handlehome =() =>{
     navigatehome("/home")
    }
    const handlesignup =() =>{
    navigatesignup("/signup")
    }
  return (
    <>
    <style>
        {`
        body{
        background-image:url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFBeY4RQUMYKhQQDXP0NRv5GZzjxHJbZS44Q&s );
        background-size: cover;
        }
        `}
    </style>
<body style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}}> 
   <div className="lform">
        <h2 style={{color:'green'}}>LOGIN</h2>

        <div className="formlogin">
            <label>Username:</label>
            <input type="text"></input>
        </div>

        <div className="formlogin">
            <label>Password:</label>
            <input type="password"></input>
        </div>
        <Button variant="contained" style={{backgroundColor:"green",marginRight:"10px"}} onClick={handlehome}>LOGIN</Button>
        <Button variant="contained" style={{backgroundColor:"orange" }} onClick={handlesignup}>SIGNUP</Button>
    </div>
    </body>
           

    </>
  )
}

export default Login