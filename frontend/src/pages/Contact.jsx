import { useState } from 'react'
import { sendMessage, ApiError } from '../services/api' 
import { FaPaperPlane } from 'react-icons/fa'
import './Contact.css'          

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
      <header className="contact-header">
        <h1>Contacto</h1>
        <p>¿Tienes un proyecto o una oportunidad? Escríbeme y te responderé pronto.</p>
      </header>

      <form className="contact-card" onSubmit={handleSubmit}>
        <div>
          <div className={`field ${fieldErrors.name ? 'field-error' : ''}`}>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder=" "
              value={form.name}
              onChange={handleChange}
              required
              maxLength={100}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            />
            <label htmlFor="contact-name">Nombre</label>
          </div>
          {fieldErrors.name && (
            <p id="contact-name-error" className="field-error-text">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <div className={`field ${fieldErrors.email ? 'field-error' : ''}`}>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder=" "
              value={form.email}
              onChange={handleChange}
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            />
            <label htmlFor="contact-email">Correo electrónico</label>
          </div>
          {fieldErrors.email && (
            <p id="contact-email-error" className="field-error-text">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <div className={`field ${fieldErrors.content ? 'field-error' : ''}`}>
            <textarea
              id="contact-content"
              name="content"
              placeholder=" "
              value={form.content}
              onChange={handleChange}
              required
              maxLength={2000}
              rows={6}
              aria-invalid={Boolean(fieldErrors.content)}
              aria-describedby={fieldErrors.content ? 'contact-content-error' : undefined}
            />
            <label htmlFor="contact-content">Mensaje</label>
          </div>
          {fieldErrors.content && (
            <p id="contact-content-error" className="field-error-text">{fieldErrors.content}</p>
          )}
        </div>

        <button className="contact-submit" type="submit" disabled={sending}>
          <FaPaperPlane aria-hidden="true" />
          {sending ? 'Enviando…' : 'Enviar mensaje'}
        </button>

        <div className="contact-feedback" aria-live="polite">
          {status === 'success' && (
            <p className="contact-success">¡Gracias! Tu mensaje fue enviado. Te responderé pronto.</p>
          )}
        </div>

        {generalError && <p className="contact-alert" role="alert">{generalError}</p>}
      </form>
    </section>
  )
}

export default Contact