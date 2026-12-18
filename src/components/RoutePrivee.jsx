import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';

export function RoutePrivee({ roles }){
    const { utilisateur } = useAuth();
    const location = useLocation();

    if (!utilisateur){
        return <Navigate to="/connexion" replace state={{ depuis: location.pathname}}/>;
    }

    if (roles && !roles.includes(utilisateur.role)){
        return <p role="alert" style={{ color: 'red'}}>Accés refusé : role insuffisant.</p>;
    }
    return <Outlet/>;
}
