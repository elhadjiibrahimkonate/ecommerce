// script.js - Fonctionnalités supplémentaires

// Gestion du panier
let cart = {
    items: [],
    total: 0,
    updateCount: function() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        const total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = `${count} article${count > 1 ? 's' : ''}`;
        });
        
        document.querySelectorAll('.cart-price').forEach(el => {
            el.textContent = `${total.toFixed(2)} €`;
        });
    },
    addItem: function(productId, name, price, quantity = 1) {
        const existingItem = this.items.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: name,
                price: price,
                quantity: quantity
            });
        }
        
        this.updateCount();
        this.saveToLocalStorage();
    },
    saveToLocalStorage: function() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    },
    loadFromLocalStorage: function() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.items = JSON.parse(savedCart);
            this.updateCount();
        }
    }
};

// Initialiser le panier au chargement
document.addEventListener('DOMContentLoaded', function() {
    cart.loadFromLocalStorage();
    
    // Ajouter des écouteurs d'événements aux boutons "Ajouter au panier"
    document.querySelectorAll('.add-to-cart, .add-to-cart-large').forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card, .product-details');
            const productId = productCard.dataset.productId || 'prod_' + Math.random().toString(36).substr(2, 9);
            const productName = productCard.querySelector('.product-title').textContent;
            const productPrice = parseFloat(productCard.querySelector('.current-price').textContent.replace(/[^\d,]/g, '').replace(',', '.'));
            const quantity = parseInt(document.getElementById('quantity')?.value || 1);
            
            cart.addItem(productId, productName, productPrice, quantity);
            
            // Afficher une notification
            showNotification(`${productName} ajouté au panier !`);
        });
    });
});

// Fonction pour afficher des notifications
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Gestion des filtres (version simplifiée)
function applyFilters() {
    const products = document.querySelectorAll('.product-card');
    const searchTerm = document.querySelector('.search-bar input').value.toLowerCase();
    
    products.forEach(product => {
        const title = product.querySelector('.product-title').textContent.toLowerCase();
        const desc = product.querySelector('.product-desc').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || desc.includes(searchTerm)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Ajouter un écouteur d'événement à la barre de recherche
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
}