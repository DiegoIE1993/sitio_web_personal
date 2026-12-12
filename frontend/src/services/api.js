const API_URL = 'http://127.0.0.1:8000/api'

export async function getProfile() {
  const response = await fetch(`${API_URL}/profile/`)
  if (!response.ok) {
    throw new Error(`Error ${response.status} al cargar el perfil`)
  }
  return response.json()
}

export async function getCertifications() {
    const response = await fetch(`${API_URL}/certifications/`)
    if (!response.ok) {
        throw new Error(`Error ${response.status} al cargar las certificaciones`)
    }
    return response.json()
}

export class ApiError extends Error {
  constructor(message, status, data){
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

export async function sendMessage({name, email, content}) {
  const response = await fetch(`${API_URL}/messages/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name, email, content }),
  })

  const data = await  response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(`Error ${response.status} al enviar el mensaje`, response.status, data)
  }

  return data

}

