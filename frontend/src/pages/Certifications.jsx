import { useEffect, useState } from 'react'
import { getCertifications } from '../services/api'
import CertificationForm from '../components/CertificationForm'

function Certifications() {
  const [certifications, setCertifications] = useState([])

  const loadCertifications = () => {
    getCertifications().then(data => {
      setCertifications(data)
    })
  }

  useEffect(() => {
    loadCertifications()
  }, [])

  return (
    <div>
      <h2>Certificaciones</h2>

      <CertificationForm onCreated={loadCertifications} />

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
