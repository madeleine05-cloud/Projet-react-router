import { describe, it, expect } from 'vitest';
import { cartReducer } from './cartReducer';

describe('cartReducer',() =>{
    it('ajoute un nouveau produit avec une quantite de 1', ()=>{
        expect(cartReducer([],{ type: 'ajouter', id: 1})).toEqual([{ id: 1, quantite: 1}]);
    });

    it('incrémente un produit déjà présent sans muter l état initial',()=>{
        const initial = [{ id:1, quantite:1}];
        const resultat =cartReducer(initial, { type:'ajouter', id: 1});
        expect(resultat).toEqual([{ id: 1, quantite: 2}]);
        expect(initial).toEqual([{ id: 1, quantite: 1}]);
    });

    it('refuse une action inconnue',()=>{
        expect(()=> cartReducer([],{ type: 'inconnue'})).toThrow('Action inconnue');
    });
});

