import {NavLink, Link} from "react-router-dom";
import { useState, useEffect } from 'react'
import logo from "../assets/logo.png";
import "./Navbar.css"

function Navbar() {

    const [open, setOpen] = useState(false);

    // cerrar menú si se agranda la pantalla
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-left" onClick={() => setOpen(false)}>
                <img src={logo} alt="" className="navbar-logo" />
                <span className="navbar-brand">
                    <span className="navbar-title">Diego Ospina</span>
                    <span className="navbar-tagline">Data &amp; Analytics</span>
                </span>
            </Link>

            <button
                type="button"
                className={`navbar-toggle ${open ? 'open' : ''}`}
                onClick={() => setOpen(!open)}
                aria-label= {open ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={open}
                aria-controls="navbar-menu"
            >
                ☰
            </button>
            <ul id="navbar-menu" className={`navbar-menu ${open ? 'show' : ''}`}>
                <li>
                    <NavLink to="/" end onClick={() => setOpen(false)}>
                        Inicio
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/profile" onClick={() => setOpen(false)}>
                        Sobre mí
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/projects" onClick={() => setOpen(false)}>
                        Proyectos
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/certifications" onClick={() => setOpen(false)}>
                        Certificaciones
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact" onClick={() => setOpen(false)}>
                        Contacto
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}
export default Navbar;