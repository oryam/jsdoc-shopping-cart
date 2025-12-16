/**
 * ShoppingCart.test.js
 * * Fichier de tests unitaires pour la classe ShoppingCart.js, utilisant Jest.
 */
const ShoppingCart = require('./ShoppingCart');

// Données de test
const productA = { id: 'A1', name: 'Ordinateur Portable', price: 1200.50 };
const productB = { id: 'B2', name: 'Souris Sans Fil', price: 25.00 };

describe('ShoppingCart', () => {
    let cart;

    // Avant chaque test, réinitialiser le panier pour garantir l'indépendance des tests
    beforeEach(() => {
        cart = new ShoppingCart();
    });

    // --- Tests d'Initialisation ---
    test('devrait initialiser un panier vide', () => {
        expect(cart.getItems()).toEqual([]);
        expect(cart.getTotal()).toBe(0);
        expect(cart.getItemCount()).toBe(0);
    });

    // --- Tests d'Ajout d'Article ---
    test('devrait ajouter un seul article au panier', () => {
        cart.addItem(productA);
        expect(cart.getItems().length).toBe(1);
        expect(cart.getItems()[0].id).toBe('A1');
        expect(cart.getItems()[0].quantity).toBe(1);
    });

    test('devrait ajouter plusieurs quantités d\'un article', () => {
        cart.addItem(productA, 3);
        expect(cart.getItemCount()).toBe(3);
        expect(cart.getItems()[0].quantity).toBe(3);
    });

    test('devrait augmenter la quantité si le même article est ajouté deux fois', () => {
        cart.addItem(productA, 1);
        cart.addItem(productA, 2);
        expect(cart.getItems().length).toBe(1);
        expect(cart.getItems()[0].quantity).toBe(3);
        expect(cart.getItemCount()).toBe(3);
    });

    test('devrait ajouter différents articles', () => {
        cart.addItem(productA);
        cart.addItem(productB, 5);
        expect(cart.getItems().length).toBe(2);
        expect(cart.getItemCount()).toBe(6);
    });

    // --- Tests de Calcul du Total ---
    test('devrait calculer le total correctement avec un seul article', () => {
        cart.addItem(productA, 2); // 1200.50 * 2 = 2401.00
        expect(cart.getTotal()).toBe(2401.00);
    });

    test('devrait calculer le total correctement avec plusieurs articles', () => {
        cart.addItem(productA, 1); // 1200.50
        cart.addItem(productB, 4); // 25.00 * 4 = 100.00
        // Total: 1200.50 + 100.00 = 1300.50
        expect(cart.getTotal()).toBe(1300.50);
    });

    test('devrait gérer les prix avec des décimales et retourner un total précis', () => {
        const productC = { id: 'C3', name: 'Stylo', price: 0.99 };
        cart.addItem(productC, 3); // 0.99 * 3 = 2.97
        expect(cart.getTotal()).toBe(2.97);
    });

    // --- Tests de Modification de Quantité ---
    test('devrait mettre à jour la quantité d\'un article existant', () => {
        cart.addItem(productA, 2);
        cart.updateQuantity('A1', 5);
        expect(cart.getItems()[0].quantity).toBe(5);
        expect(cart.getTotal()).toBe(1200.50 * 5); // 6002.50
    });

    test('devrait retirer l\'article si la quantité est mise à jour à zéro', () => {
        cart.addItem(productA);
        cart.addItem(productB);
        cart.updateQuantity('A1', 0);
        expect(cart.getItems().length).toBe(1);
        expect(cart.getItems()[0].id).toBe('B2');
    });

    test('ne devrait rien faire si l\'identifiant de produit pour la mise à jour est introuvable', () => {
        cart.addItem(productA);
        const result = cart.updateQuantity('Z99', 5);
        expect(result).toBe(false);
        expect(cart.getItems().length).toBe(1); // Le panier ne change pas
    });

    // --- Tests de Suppression d'Article ---
    test('devrait retirer un article du panier', () => {
        cart.addItem(productA);
        cart.addItem(productB);
        cart.removeItem('A1');
        expect(cart.getItems().length).toBe(1);
        expect(cart.getItems()[0].id).toBe('B2');
    });

    test('devrait retourner vrai si un article est retiré', () => {
        cart.addItem(productA);
        expect(cart.removeItem('A1')).toBe(true);
    });

    test('devrait retourner faux si l\'article à retirer est introuvable', () => {
        cart.addItem(productA);
        expect(cart.removeItem('Z99')).toBe(false);
        expect(cart.getItems().length).toBe(1); // Le panier ne change pas
    });

    // --- Tests de Vidage du Panier ---
    test('devrait vider complètement le panier', () => {
        cart.addItem(productA);
        cart.addItem(productB);
        cart.clear();
        expect(cart.getItems().length).toBe(0);
        expect(cart.getTotal()).toBe(0);
    });
});
