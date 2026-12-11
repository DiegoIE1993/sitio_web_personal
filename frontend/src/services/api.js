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

