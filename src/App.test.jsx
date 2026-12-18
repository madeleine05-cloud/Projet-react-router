
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Parcours d achat',()=>{
    it('ajoute un produit puis le retrouve dans le panier', async()=>{
        const user = userEvent.setup();
        render(
          <MemoryRouter initialEntries={['/produits/1']}>
            <AuthProvider>
            <CartProvider><App/></CartProvider>
            </AuthProvider>
          </MemoryRouter>
        );

        await user.click(screen.getByRole('button',{ name: /ajouter/i }));
        await user.click(screen.getByRole('link',{ name: /panier/i }));

        expect(screen.getByRole('heading',{ name: /mon panier/i })).toBeInTheDocument();
    });
});