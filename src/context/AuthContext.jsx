import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);


const UTILISATEURS = [ 
  { email: 'admin@exemple.com',  mdp: 'react2026', role: 'admin' },
  { email: 'client@exemple.com', mdp: 'react2026', role: 'client' },
];

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);

 
  const connecter = async (email, mdp) => {
    await new Promise((resolve) => setTimeout(resolve, 600)); 

    const trouve = UTILISATEURS.find((u) => u.email === email && u.mdp === mdp );
    if (!trouve) {
      throw new Error('Email ou mot de passe incorrect');
    }
    setUtilisateur({ email: trouve.email,tel: trouve.tel, Pseudo: trouve.Pseudo, role: trouve.role });
  };

  const deconnecter = () => setUtilisateur(null);

  return (
    <AuthContext.Provider value={{ utilisateur, connecter, deconnecter }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans un AuthProvider');
  return ctx;
}