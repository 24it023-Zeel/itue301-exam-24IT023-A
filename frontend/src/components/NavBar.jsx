import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav style={{ padding:20, background:"#1976d2" }}>
      <Link to="/" style={{color:"white",marginRight:20}}>Login</Link>

      <Link to="/book" style={{color:"white",marginRight:20}}>
        Book
      </Link>

      <Link to="/my-appointments" style={{color:"white",marginRight:20}}>
        My Appointments
      </Link>

      <Link to="/doctor" style={{color:"white"}}>
        Doctor Panel
      </Link>
    </nav>
  );
}

export default NavBar;