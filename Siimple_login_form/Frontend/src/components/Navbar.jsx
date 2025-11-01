import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out!");
    navigate("/");
  };

  const token = localStorage.getItem("token");

  return (
    <nav style={{ padding: "10px", background: "#f2f2f2" }}>
      <Link to="/dashboard">Dashboard</Link> |{" "}
      {!token && <Link to="/signup">Signup</Link>} |{" "}
      {!token && <Link to="/">Login</Link>} |{" "}
      {token && <button onClick={handleLogout}>Logout</button>}
    </nav>
  );
}
