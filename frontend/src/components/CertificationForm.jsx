import { useState } from 'react'
import { createCertification } from '../services/api' 


function CertificationForm() {
  const [title, setTitle] = useState('')
  const [institution, setInstitution] = useState('')
  const [date_obtained, setDate_obtained] = useState('')
  const [certificate_file, setCertificate_file] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()  // evita que recargue la página
    
    try {
      await createCertification({
        title,
        institution,
        date_obtained,
        certificate_file
      })

      alert('Certificación creada correctamente')
      setTitle('')
      setInstitution('')
      setDate_obtained('')
      setCertificate_file(null)
 
    } catch (error) {
      alert('Error al crear certificación')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nueva certificación</h2>

      <div>
        <label>Título</label><br />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <label>Institución</label><br />
        <input
          type="text"
          value={institution}
          onChange={(e) => setInstitution(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Fecha de obtención</label><br />
        <input
          type="date"
          value={date_obtained}
          onChange={(e) => setDate_obtained(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Certificado</label><br />
        <input
          type="file"
          onChange={(e) => setCertificate_file(e.target.files[0])}
        />
      </div>

      <button type="submit">Guardar</button>
    </form>
  )
}

export default CertificationForm
