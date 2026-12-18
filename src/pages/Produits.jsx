import { memo, useCallback, useMemo, useState} from 'react';
import { Link } from 'react-router';
import { produits } from '../data/produits';
import { useCart } from '../context/CartContext';

const CartProduit = memo(function CarteProduit({ produit, onAjouterRapide}) {
   console.log('Rendu CartProduit :', produit.nom);
   return(
    <li className="carte-produit">
      <Link to={ `/produits/${produit.id}`} ><strong>{produit.nom}</strong></Link>
      <p>{produit.prix.toLocaleString( 'fr-FR')} FCFA</p> 
      <button onClick={() => onAjouterRapide(produit.id)}>+ Panier rapide</button>
    </li>
   );
})
export function Produits() {
  const [ filtre, setFiltre ] = useState('');
  const {dispatch}= useCart();

  
  const onAjouterRapide = useCallback((id) => {
    dispatch({ type: 'ajouter', id });
  }, [dispatch]);


  const produitsVisibles = useMemo(()=> {
    return produits.filter((p) => p.nom.toLocaleLowerCase().includes(filtre.toLocaleLowerCase()));
  }, [filtre]);

  return(
    <div className="page-produits">
       <h1>Catalogue Produits</h1>
       <input className="filtre" 
        value={filtre}
        onChange={(e) => setFiltre(e.target.value)} placeholder='Rechercher un produit...'style={{ padding:'8px', marginBottom:'15px', width:'100%'}}
         />
         <ul className="listeproduits">
          {produitsVisibles.map((p) => (
            <CartProduit key={p.id}produit={p} onAjouterRapide={onAjouterRapide}  />
          ))}
         </ul>
    </div>
  );
 
   }