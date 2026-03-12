import "./Home.css"

import {FaPython, FaDatabase,  FaTable} from "react-icons/fa"
import { TbChartBar } from "react-icons/tb"



function Home(){
  return (
    <section className="hero">

      <div className="hero-container">
        
        <div className="hero-text">
          <h1>
            Transformando datos en <span>decisiones inteligentes</span>
          </h1>

          <p>
            Analista de datos y desarrollador enfocado en construir soluciones
            basadas en datos utilizando Python, SQL y herramientas de visualización
          </p>

          <div className="hero-buttons">
            <a href="/projects" className="btn-primary">
              Ver Proyectos
            </a>

            <a href="/contact" className="btn-secondary">
              Contactar
            </a>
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