

import { useState } from "react";
import {Link} from "react-router-dom";

export  default function AdminDashBoard(){
   const[isNavClicked,setNavClicked]=useState(false);
  return (
    <>
     <div>
      <h1>Admin Dashboard</h1>

      {/* Go back to user site */}
      <Link to="/">Go to User Home</Link>
    </div>
    {/* <nav className="navbar">
      <p className="header">
        <span className="header-icon">
          <img src="./images/hot-pot.png" alt="cart" />
        </span>
        <span>Cookzo</span>
      </p>
      
     
      <div className="ham-list-cont" >
        <img src="./images/hamburger.png" className="ham-menu-img"   alt="cart" onClick={()=>setNavClicked(!isNavClicked)}/>
       { isNavClicked?
      
        <div className="hamburger-menu-items" >
        
        <span  className="close" onClick={()=>setNavClicked(!isNavClicked)}>
          <img src="./images/cancel.png" alt="close" />
          
        </span>
        
         <ul className="ham-nav-bar list-style ">
          <li>
          <img src="./images/home.png" alt="cart" />
          <a href="#l-sec">Home</a>
        </li>
        <li>
          <img src="./images/dish.png" alt="cart" />
          <a href="#menu-sec">Menu</a>
        </li>
        <li>
          <img src="./images/customer-service.png" alt="cart" />
          <a href="#ser-sec">Services</a>
        </li>
        <li>
          <img src="./images/call.png" alt="cart" />
          <a href="#con-sec">Contact</a>
        </li>
        <li>
            <img src="./images/user (1).png" alt="cart" />
             <a href="#ser-sec">Sign in</a>
        </li>
        <li>
            <img src="./images/cart1.png" alt="cart" />
             <a href="#ser-sec">Cart</a>
        </li>
          </ul> 
          </div>
        :''
      }
       </div>
      
       
      <ul className="nav-bar list-style">
        <li>
          <a href="#l-sec">Home</a>
        </li>
        <li>
          <a href="#menu-sec">Menu</a>
        </li>
        <li>
          <a href="#ser-sec">Services</a>
        </li>
        <li>
          <a href="#con-sec">Contact</a>
        </li>
        <li className="signin box-icon">
            <img src="./images/exit.png" alt="cart" />
        </li>
        <li className="signin box-icon">
            <img src="./images/bag.png" alt="cart" />
        </li>
      </ul>
    </nav> */}
    </>
  )
  }