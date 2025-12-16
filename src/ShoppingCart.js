/**
 * module description
 * @module ShoppingCart
 */

/**
 * ShoppingCart.js
 * * Classe pour gérer les actions d'un panier d'achat.
 * Chaque produit est stocké sous la forme { id: '...', name: '...', price: 0.00, quantity: 1 }.
 */
class ShoppingCart {
    constructor() {
        this.items = [];
    }

    /**
     * Ajoute un produit au panier. Si le produit existe déjà, sa quantité est incrémentée.
     * @param {Object} product - Le produit à ajouter (doit avoir id, name, price).
     * @param {number} [quantity=1] - La quantité à ajouter.
     */
    addItem(product, quantity = 1) {
        if (!product || !product.id || !product.name || typeof product.price !== 'number' || product.price < 0) {
            throw new Error("Produit invalide : id, name, et price >= 0 sont requis.");
        }

        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }
    }

    /**
     * Met à jour la quantité d'un produit dans le panier.
     * Si la nouvelle quantité est <= 0, le produit est retiré.
     * @param {string} productId - L'identifiant du produit.
     * @param {number} newQuantity - La nouvelle quantité.
     * @returns {boolean} Vrai si le produit a été trouvé et mis à jour/supprimé, faux sinon.
     */
    updateQuantity(productId, newQuantity) {
        const index = this.items.findIndex(item => item.id === productId);

        if (index === -1) {
            return false; // Produit non trouvé
        }

        if (newQuantity <= 0) {
            this.items.splice(index, 1); // Supprimer l'article
        } else {
            this.items[index].quantity = newQuantity;
        }

        return true;
    }

    /**
     * Retire un produit complètement du panier.
     * @param {string} productId - L'identifiant du produit à retirer.
     * @returns {boolean} Vrai si le produit a été trouvé et retiré, faux sinon.
     */
    removeItem(productId) {
        const initialLength = this.items.length;
        this.items = this.items.filter(item => item.id !== productId);
        return this.items.length < initialLength;
    }

    /**
     * Vide complètement le panier d'achat.
     */
    clear() {
        this.items = [];
    }

    /**
     * Calcule et retourne le total du panier (somme de (prix * quantité) de tous les articles).
     * @returns {number} Le total formaté à deux décimales.
     */
    getTotal() {
        const total = this.items.reduce((acc, item) => {
            return acc + (item.price * item.quantity);
        }, 0);

        // Assurez-vous que le total est formaté avec deux décimales (pour éviter les problèmes de flottants)
        return parseFloat(total.toFixed(2));
    }

    /**
     * Retourne la liste actuelle des articles dans le panier.
     * @returns {Array} La liste des articles.
     */
    getItems() {
        return this.items;
    }

    /**
     * Retourne le nombre total d'articles dans le panier.
     * @returns {number} Le nombre total d'articles.
     */
    getItemCount() {
        return this.items.reduce((acc, item) => acc + item.quantity, 0);
    }
}

// Export de la classe pour utilisation dans d'autres fichiers (comme les tests)
module.exports = ShoppingCart;
