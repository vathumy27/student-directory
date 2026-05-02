import { Link } from "react-router-dom";

 function Header() {
  return (
    <header className="header">
      <h2>&#127891; Student Directory</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}
export default Header