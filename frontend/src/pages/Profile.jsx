
import {FaGithub, FaLinkedin,FaEnvelope,FaFilePdf} from "react-icons/fa"
import { useEffect, useState } from 'react'
import { getProfile } from '../services/api'
import './Profile.css'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProfile()
      .then(data => setProfile(data))
      .catch(err => setError(err.message))
  }, [])

  if (error) return <p>No se pudo cargar el perfil: Intenta más tarde.</p>
  if (!profile) return <p>Cargando perfil...</p>

  return (
    <section className="profile">
      {profile.profile_image && (
        <img
          className="profile-image"
          src={profile.profile_image}
          alt={`Foto de ${profile.full_name}`}
        />
      )}
      <div className="profile-info">
        <h1 className="profile-name">{profile.full_name}</h1>
        <h2 className="profile-role">{profile.role}</h2>
        <p className="profile-bio">{profile.biography}</p>

        {profile.resume && (
          <a
            className="profile-resume"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            <FaFilePdf /> Ver hoja de vida
          </a>
        )}
        <div className="profile-links">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
          )}

          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`} aria-label="Correo electrónico">
              <FaEnvelope />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default Profile
