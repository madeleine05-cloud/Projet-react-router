import { Link } from 'react-router'
import { useNavigate, } from 'react-router'
import { useAuth } from '../context/AuthContext'

export function Profil() {
  const { utilisateur, deconnecter } = useAuth()
  const navigate = useNavigate()

  return (
    <div >
       
        <h1>Mon Profil</h1>
         <article className="page-profil">
        <p className="email">Email : <strong>{utilisateur.email}</strong></p>
        <p className="role">Rôle : <strong>{utilisateur.role}</strong></p>
        <button className="button1Con" onClick={() => {
          deconnecter()
          navigate('/connexion')
        }}>
          Se déconnecter
        </button><br />
         <Link className="retour" to="/produits">
          Retour
        </Link>
      </article>
    </div>
  )
}