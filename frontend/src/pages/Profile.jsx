import { useEffect, useState } from 'react'
import { getProfile } from '../services/api'

function Profile() {
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    getProfile().then(data => {
      setProfile(data)
    })
  }, [])

  if (!profile) return <p>Cargando perfil...</p>

  return (
    <div>
      <h2>{profile.full_name}</h2>
      <h4>{profile.role}</h4>
      <p>{profile.biography}</p>

      {profile.profile_image && (
        <img 
          src={profile.profile_image}
          alt="Profile"
          width="200"
        />
      )}
    </div>
  )
}

export default Profile
