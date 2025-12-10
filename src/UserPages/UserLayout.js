
import {Navbar} from "./Navbar.js";
import { Home } from "./Home.js";
import { AboutUs } from "./AboutUs.js";
import { Menu } from "./Menu.js";
import AdminLogin from "../adminPages/AdminLogin.js";
import AdminDashBoard  from "../adminPages/AdminDashboard.js";
import {Route,Routes} from "react-router-dom";


export default function UserLayout(){
  return (
    <>
    <Navbar/>
    <Routes path="/" element>
      <Route index element={<Home/>} />
      <Route path="/aboutUs" element={<AboutUs/>}/>
      <Route path="menu" element={<Menu/>}/>
      <Route path="adminlogin" element={<AdminLogin/>}/>
      <Route path="admindashboard" element={<AdminDashBoard/>}/>
    </Routes>

    {/* ADMIN LINK FOR USERS */}
       
    </>
  )
  }