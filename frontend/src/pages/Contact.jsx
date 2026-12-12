import { useState } from 'react'
import { sendMessage, ApiError } from '../services/api'             

const INITIAL_FORM = { name: '', email: '', content: '' }

// NUEVO: textos propios en español para cada campo
const FIELD_MESSAGES = {
  name: 'Escribe tu nombre (máximo 100 caracteres).',
  email: 'Escribe un correo válido, por ejemplo nombre@dominio.com',
  content: 'Escribe tu mensaje (máximo 2000 caracteres).',
}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle')                      
  const [fieldErrors, setFieldErrors] = useState({})                
  const [generalError, setGeneralError] = useState('')              

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setFieldErrors(prev => ({ ...prev, [name]: undefined }))        
    if (status === 'success') setStatus('idle')                     
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')                                            
    setFieldErrors({})                                              
    setGeneralError('')                                             

    try {
      await sendMessage(form)
      setForm(INITIAL_FORM)
      setStatus('success')                                          
    } catch (err) {
      setStatus('error')                                            
      if (err instanceof ApiError && err.status === 400 && err.data) {
        const errors = {}
        for (const field of Object.keys(err.data)) {
          errors[field] = FIELD_MESSAGES[field] ?? err.data[field][0]
        }
        setFieldErrors(errors)
      } else if (err instanceof ApiError && err.status === 429) {
        setGeneralError('Has enviado varios mensajes seguidos. Intenta de nuevo más tarde.')
      } else if (err instanceof ApiError) {
        setGeneralError('Ocurrió un error al enviar el mensaje. Intenta de nuevo en unos minutos.')
      } else {
        setGeneralError('No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.')
      }
    }
  }

  const sending = status === 'sending'                              

  return (
    <section className="contact">
      <h1>Contacto</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="contact-name">Nombre</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={100}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
          />
          {fieldErrors.name && <p id="contact-name-error">{fieldErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email">Correo electrónico</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
          />
          {fieldErrors.email && <p id="contact-email-error">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-content">Mensaje</label>
          <textarea
            id="contact-content"
            name="content"
            value={form.content}
            onChange={handleChange}
            required
            maxLength={2000}
            rows={6}
            aria-invalid={Boolean(fieldErrors.content)}
            aria-describedby={fieldErrors.content ? 'contact-content-error' : undefined}
          />
          {fieldErrors.content && <p id="contact-content-error">{fieldErrors.content}</p>}
        </div>

        <button type="submit" disabled={sending}>
          {sending ? 'Enviando…' : 'Enviar mensaje'}
        </button>

        <div aria-live="polite">
          {status === 'success' && (
            <p>¡Gracias! Tu mensaje fue enviado. Te responderé pronto.</p>
          )}
        </div>

        {generalError && <p role="alert">{generalError}</p>}
      </form>
    </section>
  )
}

export default Contact