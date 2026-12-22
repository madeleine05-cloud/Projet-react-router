import { Link } from 'react-router'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

export function Connexion() {
  const [email, setEmail] = useState('')
  const [mdp, setMdp] = useState('')
  const [erreur, setErreur] = useState(null)
  const [enCours, setEnCours] = useState(false)

  const { connecter } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  
  const depuis = location.state?.depuis ?? '/profil'

  async function soumettre(e) {
    e.preventDefault() 
    setErreur(null)
    setEnCours(true) 

    try {
      await connecter(email, mdp)
      
      navigate(depuis, { replace: true })
    } catch (err) {
      
      setErreur(err.message)
    } finally {
      setEnCours(false) 
    }
  }

  return (
    <form className="page-profil" onSubmit={soumettre}>
      <h1>Connexion</h1>
      {erreur && <p role="alert">{erreur}</p>}

      <div>
        <label>Email </label>
        <input className="filtre" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>

      <div>
        <label>Mot de passe</label>
        <input className="filtre" type="password" value={mdp} onChange={(e) => setMdp(e.target.value)} required />
        
      </div>

      <button className="button3" disabled={enCours}>
        {enCours ? 'Connexion...' : 'Se connecter'}
      </button><br />
       <Link className="retour" to="/produits">
          Retour
        </Link>
    </form>
  )
}