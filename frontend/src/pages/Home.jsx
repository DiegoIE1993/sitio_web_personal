import { Link } from "react-router-dom"
import "./Home.css"

import {FaPython, FaDatabase,  FaTable} from "react-icons/fa"
import { TbChartBar } from "react-icons/tb"



function Home(){
  return (
    <section className="hero">

      <div className="hero-container">
        
        <div className="hero-text">
          <p className="hero-eyebrow">Hola, soy Diego Ospina</p>
          <h1>
            Transformando datos en <span>decisiones inteligentes</span>
          </h1>

          <p className="hero-description">
            Ingeniero de Sistemas especializado en Big Data. Diseño soluciones
            de análisis de datos con Python, SQL y Power BI para convertir
            información en decisiones de negocio.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn-primary">
              Ver Proyectos
            </Link>

            <Link to="/contact" className="btn-secondary">
              Contactar
            </Link>
          </div>
        </div>

        <div className="hero-tech">

          <div className="tech-card">
            <FaPython className="tech-icon"/>
            <span>Python</span>
          </div>

          <div className="tech-card">
            <TbChartBar className="tech-icon"/>
            <span>Power BI</span>
          </div>

          
          <div className="tech-card">
            <FaDatabase className="tech-icon"/>
            <span>SQL</span>
          </div>
          
      

          <div className="tech-card">
            <FaTable className="tech-icon"/>
            <span>Excel</span>
          
          </div>

        </div>
      </div>
    </section>
  )
}

export default Home