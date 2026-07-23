const API_URL = 'http://127.0.0.1:8000/api'

export async function getProfile() {
  const response = await fetch(`${API_URL}/profile/`)
  return await response.json()
}

export async function getCertifications() {
    const response = await fetch(`${API_URL}/certifications/`)
    return await response.json()
}

export async function createCertification(data){
    const formData = new FormData()

    formData.append('title', data.title)
    formData.append('institution', data.institution)
    formData.append('date_obtained', data.date_obtained)

    if(data.certificate_file){
        formData.append('certificate_file', data.certificate_file)
    }

    const response = await fetch(`${API_URL}/certifications/`, {
        method: 'POST',
        body: formData,
    })

    if (!response.ok){
        const error = await response.json()
        console.error('Error API:', error)
        throw error
    }

    return response.json()
   
}