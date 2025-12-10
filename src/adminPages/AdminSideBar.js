import {Link} from "react-router-dom";


export function AdminSidebar(){
  return (
    <nav className="navbar">
     <p className="app-title">DishDash</p>
     <ul className="nav-links flex">
      <Link to="/">Home</Link>
      <Link to="/aboutus">About us</Link>
      <Link to="/menu">Menu</Link>
      <Link to="/adminlogin">Admin</Link>
      </ul>
    </nav>
  )
}