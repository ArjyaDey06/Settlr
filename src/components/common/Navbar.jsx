import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
      <Link to="/">Settlr</Link>{" | "}
      <Link to="/explore">Explore</Link>{" | "}
      <Link to="/list">List Property</Link>{" | "}
      <Link to="/auth">Login</Link>
    </nav>
  );
}
