
import { Link } from 'react-router'
import { produits } from '../data/produits'
import { useCart } from '../context/CartContext'

export function Panier() {
  const { lignes, dispatch } = useCart()
  if (lignes.length === 0) return <p className="vide">Votre panier est vide. <Link to="/produits">Voir les produits</Link></p>
  const detail = lignes.map((l) => ({ ...l, produit: produits.find((p) => p.id === l.id) }))
  const total = detail.reduce((s, l) => s + l.produit.prix * l.quantite, 0)
  const agir = (type, id, delta) => dispatch({ type, id, delta })
  return (
    <>
      <h1 className="panier">Mon panier</h1>
      <ul className="listepanier">
        {detail.map((l) => (
          <li key={l.id}>
            {l.produit.nom} x {l.quantite} <br/><br/> 
            <button className="button2" onClick={() => agir('changer', l.id, -1)}>-</button>  
            <button className="button2" onClick={() => agir('changer', l.id, 1)}>+</button> 
            <button className="button3" onClick={() => agir('retirer', l.id)}>Retirer</button>
          </li>
        ))}
      </ul>
      <p className="total">Total : {total.toLocaleString('fr-FR')} FCFA</p>
      <button className="button1" onClick={() => agir('vider')}>Vider le panier</button>
    </>
  )
   }