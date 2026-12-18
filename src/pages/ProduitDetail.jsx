import { Link, useNavigate, useParams } from "react-router";
import { produits } from "../data/produits"; 
import { useCart } from "../context/CartContext";

export function ProduitDetail() {
  const { dispatch } = useCart()
    const { id } = useParams(); //Toujours une chaine de caractéres
    const navigate = useNavigate();
    const produit = produits.find((p) => p.id === Number(id));
    const ajouter = () => dispatch({ type: 'ajouter', id: produit.id })
    if (!produit) {
        return <p>Produit introuvable. <Link to="/produits">Retour  catalogue</Link></p>
    }

    return (
        <article className="produits">
            <h1>{produit.nom}</h1>
            <h1>{produit.description}</h1>
            <p className="prix"><strong>{produit.prix.toLocaleString('fr-FR')} FCFA </strong></p>
            <button className="button1" onClick={() => navigate('/produits')} >Retour liste</button>
              <button className="button2" onClick={ajouter}>Ajouter au panier</button>
                 <button className="button3" onClick={() => { ajouter(); navigate('/panier') }}>Acheter maintenant</button>
        </article>
    )
}