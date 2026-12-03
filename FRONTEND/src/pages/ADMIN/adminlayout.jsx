import { Link, Outlet } from "react-router-dom";

function Admin() {
    return ( 

<div className="admin-page">
  <h2 className="admin-header">ADMIN PAGE</h2>
  <nav className="navigation-bar flex gap-4">
    <Link to="/admin/dashboard">Dashboard</Link>
    <Link to="/admin/userdetails">Details</Link>
    <Link to="/admin/settings">Settings</Link>
  </nav>
  <Outlet />
</div>
     );
}

export default Admin;