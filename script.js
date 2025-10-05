// Products Data
const products = [
    {
        id: 1,
        name: 'Luxury Teddy Bear',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1551212430-91e52a6e09c2?w=400&h=400&fit=crop',
        colors: ['Pink', 'Purple', 'White', 'Lavender'],
        sizes: ['Small', 'Medium', 'Large'],
        rating: 4.8
    },
    {
        id: 2,
        name: 'Premium Gift Box Set',
        price: 279.99,
        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=400&fit=crop',
        colors: ['Rose Gold', 'Pink', 'Purple', 'Silver'],
        sizes: ['Small', 'Medium', 'Large'],
        rating: 4.9
    },
    {
        id: 3,
        name: 'Aromatherapy Candle Set',
        price: 459.99,
        image: 'https://images.unsplash.com/photo-1602874801007-fd0f6a5c86c4?w=400&h=400&fit=crop',
        colors: ['Rose', 'Lavender', 'Vanilla', 'Cherry Blossom'],
        sizes: ['Set of 3', 'Set of 5', 'Set of 10'],
        rating: 4.7
    },
    {
        id: 4,
        name: 'Crystal Jewelry Box',
        price: 429.99,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
        colors: ['Pink', 'Purple', 'Rose Gold', 'Pearl White'],
        sizes: ['Small', 'Medium'],
        rating: 4.6
    },
    {
        id: 5,
        name: 'Deluxe Floral Bouquet',
        price: 649.99,
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
        colors: ['Pink Mix', 'Purple Mix', 'Pastel Mix', 'Rose Mix'],
        sizes: ['Small', 'Medium', 'Large', 'Premium'],
        rating: 5.0
    },
    {
        id: 6,
        name: 'Designer Mug Collection',
        price: 289.99,
        image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
        colors: ['Pink', 'Lavender', 'Rose', 'Gradient'],
        sizes: ['Single', 'Set of 2', 'Set of 4'],
        rating: 4.5
    }
];

// State
let cart = [];
let selectedProduct = null;
let selectedColor = null;
let selectedSize = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
    showPage('home');
});

// Page Navigation
function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(pageName + '-page').classList.add('active');
    
    const navBtn = document.getElementById('nav-' + pageName);
    if (navBtn) navBtn.classList.add('active');
    
    if (pageName === 'cart') {
        renderCart();
    } else if (pageName === 'checkout') {
        renderCheckout();
    }
    
    window.scrollTo(0, 0);
}

// Render Products
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-text">(${product.rating})</span>
                </div>
                <div class="product-price">R ${product.price.toFixed(2)}</div>
                <button class="select-btn" onclick="openModal(${product.id})">Select Options</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Generate Stars
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<span class="star">★</span>';
        } else {
            stars += '<span class="star empty">★</span>';
        }
    }
    return stars;
}

// Open Modal
function openModal(productId) {
    selectedProduct = products.find(p => p.id === productId);
    selectedColor = selectedProduct.colors[0];
    selectedSize = selectedProduct.sizes[0];
    
    const modal = document.getElementById('product-modal');
    document.getElementById('modal-image').src = selectedProduct.image;
    document.getElementById('modal-name').textContent = selectedProduct.name;
    document.getElementById('modal-rating').innerHTML = generateStars(selectedProduct.rating) + 
        `<span class="rating-text">(${selectedProduct.rating})</span>`;
    document.getElementById('modal-price').textContent = `R ${selectedProduct.price.toFixed(2)}`;
    
    // Render colors
    const colorsDiv = document.getElementById('modal-colors');
    colorsDiv.innerHTML = '';
    selectedProduct.colors.forEach(color => {
        const btn = document.createElement('button');
        btn.className = 'option-btn pink-btn';
        if (color === selectedColor) btn.classList.add('selected');
        btn.textContent = color;
        btn.onclick = () => selectColor(color);
        colorsDiv.appendChild(btn);
    });
    
    // Render sizes
    const sizesDiv = document.getElementById('modal-sizes');
    sizesDiv.innerHTML = '';
    selectedProduct.sizes.forEach(size => {
        const btn = document.createElement('button');
        btn.className = 'option-btn purple-btn';
        if (size === selectedSize) btn.classList.add('selected');
        btn.textContent = size;
        btn.onclick = () => selectSize(size);
        sizesDiv.appendChild(btn);
    });
    
    modal.classList.add('active');
}

// Close Modal
function closeModal() {
    document.getElementById('product-modal').classList.remove('active');
    selectedProduct = null;
    selectedColor = null;
    selectedSize = null;
}

// Select Color
function selectColor(color) {
    selectedColor = color;
    const buttons = document.querySelectorAll('#modal-colors .option-btn');
    buttons.forEach(btn => {
        btn.classList.remove('selected');
        if (btn.textContent === color) {
            btn.classList.add('selected');
        }
    });
}

// Select Size
function selectSize(size) {
    selectedSize = size;
    const buttons = document.querySelectorAll('#modal-sizes .option-btn');
    buttons.forEach(btn => {
        btn.classList.remove('selected');
        if (btn.textContent === size) {
            btn.classList.add('selected');
        }
    });
}

// Add to Cart
function addToCartFromModal() {
    if (!selectedProduct) return;
    
    const cartItem = {
        ...selectedProduct,
        selectedColor: selectedColor,
        selectedSize: selectedSize,
        quantity: 1,
        cartId: Date.now()
    };
    
    cart.push(cartItem);
    updateCartCount();
    closeModal();
    
    // Show feedback
    alert('✨ Added to cart!');
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Render Cart
function renderCart() {
    const cartContent = document.getElementById('cart-content');
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛍️</div>
                <p>Your cart is empty</p>
                <button class="cta-btn" onclick="showPage('products')">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    cartContent.innerHTML = `
        <div class="cart-layout">
            <div class="cart-items" id="cart-items-list"></div>
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>R ${getSubtotal().toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Delivery</span>
                    <span>${getDeliveryFee() === 0 ? 'FREE' : 'R ' + getDeliveryFee().toFixed(2)}</span>
                </div>
                ${getSubtotal() > 1500 ? '<div class="free-delivery">🎉 Free delivery unlocked!</div>' : ''}
                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>R ${getTotal().toFixed(2)}</span>
                </div>
                <button class="checkout-btn" onclick="showPage('checkout')">Proceed to Checkout</button>
            </div>
        </div>
    `;
    
    const itemsList = document.getElementById('cart-items-list');
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-details">Color: ${item.selectedColor}</div>
                <div class="cart-item-details">Size: ${item.selectedSize}</div>
                <div class="cart-item-price">R ${item.price.toFixed(2)}</div>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn" onclick="updateQuantity(${item.cartId}, -1)">−</button>
                <span class="quantity">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.cartId}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.cartId})">🗑️</button>
        `;
        itemsList.appendChild(itemDiv);
    });
}

// Update Quantity
function updateQuantity(cartId, change) {
    const item = cart.find(i => i.cartId === cartId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        updateCartCount();
        renderCart();
    }
}

// Remove from Cart
function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    updateCartCount();
    renderCart();
}

// Get Subtotal
function getSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Get Delivery Fee
function getDeliveryFee() {
    const subtotal = getSubtotal();
    if (subtotal > 1500) return 0;
    if (subtotal > 800) return 85.00;
    return 135.00;
}

// Get Total
function getTotal() {
    return getSubtotal() + getDeliveryFee();
}

// Render Checkout
function renderCheckout() {
    const total = getTotal();
    document.getElementById('checkout-total').textContent = `R ${total.toFixed(2)}`;
    
    const summaryDiv = document.getElementById('checkout-summary');
    summaryDiv.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-items">
            ${cart.map(item => `
                <div class="summary-item">
                    <img src="${item.image}" alt="${item.name}" class="summary-item-image">
                    <div class="summary-item-info">
                        <div class="summary-item-name">${item.name}</div>
                        <div class="summary-item-details">${item.selectedColor} • ${item.selectedSize}</div>
                        <div class="summary-item-details">Qty: ${item.quantity}</div>
                        <div class="summary-item-price">R ${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="summary-row">
            <span>Items (${cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
            <span>R ${getSubtotal().toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Delivery</span>
            <span>${getDeliveryFee() === 0 ? 'FREE' : 'R ' + getDeliveryFee().toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total</span>
            <span class="highlight">R ${total.toFixed(2)}</span>
        </div>
        <button class="confirm-btn" onclick="confirmOrder()">
            <span>📤</span>
            Confirm Order
        </button>
        <div class="order-note">🔒 Secure payment • 💝 Gift wrapped</div>
    `;
}

// Confirm Order
function confirmOrder() {
    alert('🎉 Order confirmed! Please send your proof of payment to:\n\n📧 payments@sweetgifts.co.za\n📱 +27 82 456 7890\n\nThank you for shopping with us! 💕');
    cart = [];
    updateCartCount();
    showPage('home');
}
