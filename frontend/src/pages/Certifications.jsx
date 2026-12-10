import { useEffect, useState } from 'react'
import { getCertifications } from '../services/api'
import {FaAward, FaRegCalendarAlt, FaShieldAlt, FaRegFileAlt} from 'react-icons/fa'
import './Certifications.css'

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(year, month -1, day)
  return date.toLocaleDateString('es-CO', {month: 'long', year: 'numeric'})
}


function Certifications() {
  const [certifications, setCertifications] = useState(null)
  const [error, setError] = useState(null)


  useEffect(() => {
    getCertifications()
      .then(data => setCertifications(data))
      .catch(err => setError(err.message))
  }, [])

  if (error) return <p>No se pudieron cargar las certificaciones. Intenta más tarde.</p>
  if (!certifications) return <p>Cargando certificaciones...</p>

  return (
    <section className="certifications">
      <header className="certifications-header">
        <h1>Certificaciones</h1>
        <p>Formación continua en datos, nube e inteligencia artificial</p>
      </header>

      {certifications.length === 0 ? (
        <p className="certifications-empty">Aún no hay certificaciones registradas.</p>
      ) : (
        <div className="certifications-grid">
          {certifications.map(cert => (
            <article key={cert.id} className="cert-card">
              <div className="cert-icon">
                <FaAward />
              </div> 

              <div className="cert-heading">
                <h2>{cert.title}</h2>
                <p>{cert.institution}</p>
              </div>

              <p className="cert-date">
                <FaRegCalendarAlt /> {formatDate(cert.date_obtained)}
              </p>

              {(cert.credential_url || cert.certificate_file) && (
                <div className="cert-actions">
                  {cert.credential_url && (
                    <a className="cert-btn cert-btn-primary" href={cert.credential_url} target="_blank" rel="noreferrer">
                      <FaShieldAlt /> Verificar
                    </a>
                  )}

                  {cert.certificate_file && (
                    <a className="cert-btn cert-btn-secondary" href={cert.certificate_file} target="_blank" rel="noreferrer">
                      <FaRegFileAlt /> Ver certificado
                    </a>
                  )}

                </div>
              )}

            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Certifications
