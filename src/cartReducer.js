
export function cartReducer( lignes, action ) {
    
    switch ( action.type){
        case 'ajouter':

            return lignes.some((l) => l.id=== action.id )
            ? lignes.map((l) => (l.id === action.id ? {...l, quantite: l.quantite + 1 } : l) )
            : [...lignes, { id: action.id, quantite:1}];
       case 'changer': 
            return lignes 
            .map((l)=>( l.id === action.id ? {...l, quantite: l.quantite + action.delta } : l ))
            .filter((l)=> l.quantite > 0);
        case 'retirer':
            return lignes.filter((l)=> l.id !== action.id);
        case 'vider':
            return[];
        default:
                throw new Error('Action inconnue:' + action.type);
    }
}

