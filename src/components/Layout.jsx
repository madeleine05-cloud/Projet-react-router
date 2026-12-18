import { NavLink, Outlet } from "react-router";
import { useCart } from "../context/CartContext";

export function Layout() {
     const { nbArticles } = useCart()
    const styleLien = ({ isActive }) =>({
        marginRight: '15px',
        fontWeight: isActive? 'bold': 'normal',
        color: isActive ? '#0056B3': '#f1f5f8', 
    });

    return(
        <div>
            <nav className="navbar">
                <NavLink className="nav-link" to="/" end style={styleLien}>Accueil</NavLink>
                <NavLink className="nav-link" to="/produits" style={styleLien}>produits</NavLink>
                <NavLink className="nav-link" to="/panier" end style={styleLien}>Panier ({nbArticles}) </NavLink>
                <NavLink className="nav-link" to="/connexion" style={styleLien}>Connexion</NavLink>
                <NavLink className="nav-link" to="/profil" style={styleLien}>Profil</NavLink>
                
            </nav>
            <main style={{ padding: '0 20px'}}><Outlet/></main>
        </div>
    );
}