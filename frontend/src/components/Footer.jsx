import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope} from "react-icons/fa";
import { getProfile } from "../services/api";
import "./Footer.css" 

function Footer() {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        getProfile()
            .then(data => setProfile(data))
            .catch(err => console.warn('Footer: no se pudo cargar el perfil', err))
    }, [])

    return (
        <footer className="footer">
            <div className="footer-container">

                {/* BRAND */}
                <div className="footer-brand">
                    <h3 className="brand-title">Diego Ospina</h3>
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
                            <NavLink to="/profile">Sobre mí</NavLink>
                        </li>
                        <li>
                            <NavLink to="/projects">Proyectos</NavLink>
                        </li>
                        <li>
                            <NavLink to="/certifications">Certificaciones</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact">Contacto</NavLink>
                        </li>
                    </ul>
                </div>

                {/* SOCIAL */}
                <div className="footer-contact">
                    <h4>Contacto Profesional</h4>
                    {profile && (
                        <div className="social-icons">
                            {profile.github && (
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                >
                                    <FaGithub />
                                </a>
                            )}
                            {profile.linkedin && (
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedin />  
                                </a>
                            )}

                            {profile.email && (
                                <a
                                    href={`mailto:${profile.email} `}
                                    aria-label="Correo electrónico"
                                >
                                    <FaEnvelope />
                                </a>
                            )}

                        </div>
                    )}
                    
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} Diego Ospina . Data &amp; Analytics
            </div>
        </footer>

    )
}

export default Footer