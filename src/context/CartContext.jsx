 import { createContext, useContext, useMemo, useReducer } from "react";
 import { cartReducer} from "../cartReducer";

 const CartContext = createContext(null);

 export function CartProvider({children}) {
    const [lignes, dispatch] = useReducer(cartReducer, []);

    const value = useMemo(
        () => ({
            lignes,
            dispatch,
            nbArticles : lignes.reduce((n, l) => n + l.quantite, 0)
        }),
        [lignes]
    );
    return <CartContext.Provider value ={value}>{children}</CartContext.Provider>;
 }
  export function useCart(){
    const ctx = useContext(CartContext);
    if(!ctx) throw new Error('useCart doit etre utilisé dans un CartProvider');
    return ctx;
  }
