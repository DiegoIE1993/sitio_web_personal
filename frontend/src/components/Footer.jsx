import { NavLink } from "react-router-dom";
import {FaGithub, FaLinkedin} from "react-icons/fa"
import "./Footer.css" 

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* BRAND */}
                <div className="footer-brand">
                    <h3 className="brand-title">Analitycs</h3>
                    <p className="brand-description">
                        Portafolio profesional enfocado en análisis estratégico de datos,
                        visualización y desarrollo con Python.
                    </p>
                    <p className="brand-tagline">
                        Transformando datos en decisiones inteligentes.
                    </p>
                </div>

                {/* NAVIGATION */}
                <div className="footer-links">
                    <h4>Navegación</h4>
                    <ul>
                        <li>
                            <NavLink to="/" end>Inicio</NavLink>
                        </li>
                        <li>
                            <NavLink to="/perfil">Sobre mí</NavLink>
                        </li>
                        <li>
                            <NavLink to="/proyectos">Proyectos</NavLink>
                        </li>
                        <li>
                            <NavLink to="/certificaciones">Certificaciones</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contacto">Contacto</NavLink>
                        </li>
                    </ul>
                </div>

                {/* SOCIAL */}
                <div className="footer-contact">
                    <h4>Contacto Profesional</h4>
                    <div className="social-icons">
                        <a 
                            href="https://github.com/DiegoIE1993"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                        >
                            <FaGithub />
                        </a>

                        <a href="https://www.linkedin.com/in/diego-fernando-ospina-rendon-isds/"
                           target="_blanK"
                           rel="noreferrer"
                           aria-label="LinkedIn"
                        >
                            <FaLinkedin/>

                        </a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} Analytics | Data Analysis & Business Intelligence
            </div>
        </footer>

    )
}

export default Footer