import { useEffect, useState } from 'react'
import { getCertifications } from '../services/api'


function Certifications() {
  const [certifications, setCertifications] = useState([])


  useEffect(() => {
    getCertifications().then(data => {
      setCertifications(data)
    })
  }, [])

  return (
    <div>
      <h2>Certificaciones</h2>


      <ul>
        {certifications.map(cert => (
          <li key={cert.id}>
            <strong>{cert.title}</strong> – {cert.institution}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Certifications
