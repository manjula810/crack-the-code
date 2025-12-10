 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
// import {AdminDashBoard} from"./AdminDashboard";

export  default function AdminLogin(){
  const navigate=useNavigate();
  const[username,setUsername]=useState("");
  const[password,setPassword]=useState("");
  const[isCorrect,setCorrect]=useState(false);
  const[errorMsg,setErrorMsg]=useState("");

function handleLogin(e){
  e.preventDefault();

  const isCorrect=username==="admin08" && password==="08";
  if(isCorrect){
    setErrorMsg("");
    navigate("/admindashboard")
    console.log("LOG IN SUCCESSFULLY COMPLETED!")
  }
  else{
    
    setErrorMsg("INVALID USERNAME OR PASSWORD!!!")
    // console.log("INVALID USERNAME OR PASSWORD!!!!")
  }
}

  return (
    <>
    <div className="modal-cont overlay">
   <div className="login-cont ">
    <div className="admin-logo-cont flex">
     <img src="./images/admin.png" alt="admin-logo"/>
    </div>
    {errorMsg && <p  style={{color:"red",textAlign:"center",fontWeight:'bold'
     }}>{errorMsg}</p>}
     <input type="text" placeholder="Username" className="username" value={username} onChange={(e)=>setUsername(e.target.value)}></input>
     <input type="password" placeholder="password" className="pw"  value={password} onChange={(e)=>setPassword(e.target.value)}></input>
     <button className="btn-login" onClick={handleLogin} >Login</button>
   </div>
    </div>
    </>
  )
  }
