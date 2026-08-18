// Application state
let PRODUCTS = [];
let cart = JSON.parse(localStorage.getItem('phonica_cart')) || [];
let activeFilters = {
    brand: 'all',
    search: '',
    maxPrice: 6000
};

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const searchInput = document.getElementById('search-input');
const priceRange = document.getElementById('price-range');
const priceValue = document.getElementById('price-value');
const brandButtons = document.querySelectorAll('.brand-btn');
const productModal = document.getElementById('product-modal');
const checkoutModal = document.getElementById('checkout-modal');

// Initialize Store
async function init() {
    // Show a loading skeleton or indicator
    productsGrid.innerHTML = `
        <div class="no-results">
            <h3>טוען מוצרים...</h3>
            <p>אנא המתן בזמן שאנו מתחברים למסד הנתונים</p>
        </div>
    `;

    try {
        const response = await fetch('get_products.php');
        const data = await response.json();
        
        if (data && !data.error) {
            PRODUCTS = data;
        } else {
            console.error("Database API Error:", data ? data.error : "Unknown error");
            showToast("שגיאה בטעינת המוצרים ממסד הנתונים");
        }
    } catch (e) {
        console.error("Fetch products failed, using offline fallback.", e);
        showToast("לא ניתן להתחבר לשרת המוצרים");
    }

    renderProducts();
    updateCartUI();
    setupEventListeners();
    
    // Set max price slider dynamically based on loaded products
    if (PRODUCTS.length > 0) {
        const maxVal = Math.max(...PRODUCTS.map(p => p.price));
        priceRange.max = maxVal + 100;
        priceRange.value = maxVal + 100;
        activeFilters.maxPrice = maxVal + 100;
        priceValue.textContent = `₪${priceRange.value.toLocaleString()}`;
    }
}

// Render Products
function renderProducts() {
    if (PRODUCTS.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <h3>לא נטענו מוצרים</h3>
                <p>שגיאה בחיבור למסד הנתונים או שהקטלוג ריק.</p>
            </div>
        `;
        return;
    }

    const filtered = PRODUCTS.filter(product => {
        const matchesBrand = activeFilters.brand === 'all' || product.brand === activeFilters.brand;
        const matchesSearch = product.name.toLowerCase().includes(activeFilters.search.toLowerCase()) || 
                             product.description.toLowerCase().includes(activeFilters.search.toLowerCase());
        const matchesPrice = product.price <= activeFilters.maxPrice;
        return matchesBrand && matchesSearch && matchesPrice;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <h3>לא נמצאו טלפונים התואמים את הסינון</h3>
                <p>נסה לשנות את מילות החיפוש או להגדיל את טווח המחירים</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image-container" onclick="openProductDetails(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand.toUpperCase()}</div>
                <h3 class="product-title" onclick="openProductDetails(${product.id})">${product.name}</h3>
                <p class="product-desc">${product.description.substring(0, 75)}...</p>
                <div class="product-footer">
                    <span class="product-price">₪${product.price.toLocaleString()}</span>
                    <button class="btn btn-primary btn-sm btn-icon-only" onclick="addToCart(${product.id})" aria-label="הוסף לעגלה">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open Product Details Modal
window.openProductDetails = function(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const modalBody = document.getElementById('modal-product-details');
    modalBody.innerHTML = `
        <div class="modal-grid">
            <div class="modal-image-col">
                <img src="${product.image}" alt="${product.name}" class="modal-product-image">
            </div>
            <div class="modal-info-col">
                <span class="product-brand">${product.brand.toUpperCase()}</span>
                <h2>${product.name}</h2>
                <div class="modal-price">₪${product.price.toLocaleString()}</div>
                <p class="modal-desc-full">${product.description}</p>
                
                <h4 class="specs-title">מפרט טכני:</h4>
                <ul class="specs-list">
                    <li><strong>מסך:</strong> ${product.specs.screen}</li>
                    <li><strong>מעבד:</strong> ${product.specs.processor}</li>
                    <li><strong>נפח אחסון:</strong> ${product.specs.storage}</li>
                    <li><strong>מערך מצלמות:</strong> ${product.specs.camera}</li>
                    <li><strong>סוללה:</strong> ${product.specs.battery}</li>
                </ul>

                <button class="btn btn-primary btn-block" style="margin-top: 1.5rem;" onclick="addToCart(${product.id}); closeProductModal()">
                    הוסף לעגלת הקניות
                </button>
            </div>
        </div>
    `;
    
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeProductModal = function() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
};

// Cart Logic
window.addToCart = function(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    openCart();
    showToast(`${product.name} נוסף לעגלה!`);
};

window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
};

window.updateQuantity = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
        updateCartUI();
    }
};

function saveCart() {
    localStorage.setItem('phonica_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Total count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
    cartCount.style.display = totalCount > 0 ? 'flex' : 'none';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-view">
                <svg xmlns="http://www.w3.org/2000/svg" class="empty-cart-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p>עגלת הקניות שלך ריקה</p>
                <button class="btn btn-secondary btn-sm" onclick="closeCart()">המשך לקנות</button>
            </div>
        `;
        cartTotal.textContent = '₪0';
        document.getElementById('checkout-btn').disabled = true;
        return;
    }

    document.getElementById('checkout-btn').disabled = false;
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">₪${item.price.toLocaleString()}</div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">הסר</button>
                </div>
            </div>
        </div>
    `).join('');

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₪${totalPrice.toLocaleString()}`;
}

window.openCart = function() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeCart = function() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
};

// Checkout Simulation
window.openCheckout = function() {
    closeCart();
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Fill total sum in checkout
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('checkout-total-sum').textContent = `₪${totalPrice.toLocaleString()}`;
};

window.closeCheckout = function() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
};

// Submit Order Form
document.getElementById('checkout-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const customerName = document.getElementById('cust-name').value;
    
    // Simulate successful order
    showSuccessOrder(customerName);
});

function showSuccessOrder(name) {
    const modalContent = document.querySelector('#checkout-modal .modal-content');
    modalContent.innerHTML = `
        <div class="success-order-view" style="text-align: center; padding: 2rem;">
            <div class="success-icon-container">
                <svg xmlns="http://www.w3.org/2000/svg" class="success-checkmark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h2>תודה רבה, ${name}!</h2>
            <p>ההזמנה שלך התקבלה בהצלחה ותטופל בהקדם.</p>
            <p>מספר הזמנה: <strong>#PH-${Math.floor(100000 + Math.random() * 900000)}</strong></p>
            <button class="btn btn-primary" onclick="resetStoreAfterPurchase()" style="margin-top: 1.5rem;">חזרה לחנות</button>
        </div>
    `;
}

window.resetStoreAfterPurchase = function() {
    cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
    // Reload main HTML to restore form state
    location.reload();
};

// Event Listeners
function setupEventListeners() {
    // Brand buttons filter
    brandButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            brandButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilters.brand = btn.dataset.brand;
            renderProducts();
        });
    });

    // Search input filter
    searchInput.addEventListener('input', (e) => {
        activeFilters.search = e.target.value;
        renderProducts();
    });

    // Price range slider filter
    priceRange.addEventListener('input', (e) => {
        activeFilters.maxPrice = parseInt(e.target.value);
        priceValue.textContent = `₪${activeFilters.maxPrice.toLocaleString()}`;
        renderProducts();
    });
}

// Custom Toast Message
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Trigger slide-in animation
    setTimeout(() => toast.classList.add('visible'), 50);
    
    // Remove toast after duration
    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Launch application
document.addEventListener('DOMContentLoaded', init);
