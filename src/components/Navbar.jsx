import { Link } from "react-router-dom";
import "./css/Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
            <span className="navbar-brand">Book Explorer</span>
            <Link to="/" className="navbar-link">Home</Link>
            <Link to="/books" className="navbar-link">Books</Link>
        </nav>
    );
}

export default Navbar;