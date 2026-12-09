import { useEffect, useState } from 'react'
import { getCertifications } from '../services/api'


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
    <div>
      <h2>Certificaciones</h2>

      {certifications.length === 0 ? (
        <p>Aún no hay certificaciones registradas.</p>
      ) : (
        <ul>
          {certifications.map(cert => (
            <li key={cert.id}>
              <strong>{cert.title}</strong> – {cert.institution}
            </li>
          ))}
        </ul>      
      )}
    </div>
  )
}

export default Certifications
