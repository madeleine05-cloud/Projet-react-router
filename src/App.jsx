
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import {Produits} from "./pages/Produits";
import { ProduitDetail } from "./pages/ProduitDetail";
import { Profil } from "./pages/Profil";
import Admin from "./pages/Admin";
import {Panier } from "./pages/Panier";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { RoutePrivee } from "./components/RoutePrivee";
import { Connexion } from "./pages/Connexion";

import './App.css'
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
          <Route
            index
          element={
         <>
        <h1>Bienvenue dans ma boutique</h1>
        <img src="/boutique.jpg"/>
         </>
    }
  />   
  <Route path="/Produits" element={<Produits />} />
        <Route path="/panier" element={<Panier/>} />
        <Route path="/produits/:id" element={<ProduitDetail />} />
      </Route>
      <Route path="/connexion" element={<Connexion />} />
      <Route path="/profil" element={<Profil />} />
      <Route path="/admin" element={<RoutePrivee roles={['admin']} />}>
        <Route  index element={
          <ErrorBoundary>
            <Admin />
          </ErrorBoundary>
        } />
      </Route>
    </Routes>
  );
}

export default App;