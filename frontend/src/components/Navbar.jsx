import {Link} from "react-router-dom";
import logo from "../assets/logo.png";
import "./Navbar.css"

function Navbar() {
    return (
        <nav className="navbar">
            <div>
                <img src={logo} alt="Logo" className="navbar-logo" />
                <span className="navbar-title">Mi portafolio</span>
            </div>

            <ul className="navbar-menu">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/profile">Sobre Mi</Link></li>
                <li><Link to="/projects">Proyectos</Link></li>
                <li><Link to="/certifications">Certificaciones</Link></li>
                <li><Link to="/contact">Contacto</Link></li>
            </ul>

        </nav>
    );
}

export default Navbar;