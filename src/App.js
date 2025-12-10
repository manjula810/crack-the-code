
import UserLayout from "./UserPages/UserLayout.js";
import AdminLayout from "./adminPages/AdminLayout.js";
import {Route,Routes} from "react-router-dom";

export default function App() {
 
  return (
  <div>
    
    <Routes>

  {/* User Section */}
  <Route path="/*" element={<UserLayout />} />

  {/* Admin Section */}
  <Route path="/admin/*" element={<AdminLayout />} />

</Routes>

   
 </div>

  );
}

