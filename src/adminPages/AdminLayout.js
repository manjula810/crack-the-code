
import Orders from "./Orders";
import FoodItems from "./FoodItems";
import AdminDashboard from "./AdminDashboard";
import {Route,Routes} from "react-router-dom";
import { AdminSidebar } from "./AdminSideBar";


export default function AdminLayout(){
  return (
    <>

  <AdminSidebar />

  <Routes>
    <Route path="/" element={<AdminDashboard />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/items" element={<FoodItems />} />
  </Routes>
</>

  )
  }