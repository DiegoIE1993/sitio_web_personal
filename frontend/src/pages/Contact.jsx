import { useState } from 'react'
import { sendMessage } from '../services/api'

const INITIAL_FORM = { name: '', email: '', content: ''}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)

  function handleChange(e) {
    const { name, value } = e.target 
    setForm(prev => ({ ...prev, [name]: value}))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const saved = await sendMessage(form)
      console.log('Mensaje enviado', saved)
      setForm(INITIAL_FORM)
    } catch (err) {
      console.error('No se pudo enviar el mensaje', err)
    }
  }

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
          />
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
          />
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
          />
        </div>

        <button type="submit">Enviar mensaje</button>
      
      </form>
    </section>
  )
}

export default Contact