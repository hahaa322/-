// ========== ТОВАРЫ (24 ИГРЫ) ==========
const products = [
    { id: 1, name: "Cyberpunk 2077: Phantom Liberty", category: "Экшен", price: 2499, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2064180/header.jpg", desc: "Шпионский триллер в мире киберпанка.", specs: "CD Projekt Red | 2023" },
    { id: 2, name: "God of War Ragnarök", category: "Экшен", price: 3499, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg", desc: "Эпичное завершение саги Кратоса.", specs: "Santa Monica | 2022" },
    { id: 3, name: "Hogwarts Legacy", category: "Экшен", price: 2799, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg", desc: "Открытый мир в мире Гарри Поттера.", specs: "Avalanche | 2023" },
    { id: 4, name: "Ghost of Tsushima", category: "Экшен", price: 2999, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg", desc: "Самурайский экшен.", specs: "Sucker Punch | 2020" },
    { id: 5, name: "Call of Duty: MW III", category: "Шутер", price: 3999, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1938090/header.jpg", desc: "Новая часть культового шутера.", specs: "Sledgehammer | 2023" },
    { id: 6, name: "Battlefield 2042", category: "Шутер", price: 1899, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1517290/header.jpg", desc: "Мультиплеерный шутер.", specs: "EA DICE | 2021" },
    { id: 7, name: "DOOM Eternal", category: "Шутер", price: 1599, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg", desc: "Динамичный шутер с демонами.", specs: "id Software | 2020" },
    { id: 8, name: "Rainbow Six Siege", category: "Шутер", price: 1299, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/359550/header.jpg", desc: "Тактический шутер.", specs: "Ubisoft | 2015" },
    { id: 9, name: "Overwatch 2", category: "Шутер", price: 0, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2357570/header.jpg", desc: "Бесплатный шутер.", specs: "Blizzard | Free" },
    { id: 10, name: "Elden Ring", category: "РПГ", price: 3199, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg", desc: "Игра года 2022.", specs: "FromSoftware" },
    { id: 11, name: "Baldur's Gate 3", category: "РПГ", price: 2899, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg", desc: "Лучшая CRPG.", specs: "Larian Studios" },
    { id: 12, name: "The Witcher 3", category: "РПГ", price: 999, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg", desc: "Легендарная RPG.", specs: "CD Projekt | 2015" },
    { id: 13, name: "Diablo IV", category: "РПГ", price: 3699, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2344520/header.jpg", desc: "Тёмное фэнтези.", specs: "Blizzard | 2023" },
    { id: 14, name: "Starfield", category: "РПГ", price: 2999, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg", desc: "Космическая RPG.", specs: "Bethesda | 2023" },
    { id: 15, name: "Forza Horizon 5", category: "Гонки", price: 2799, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg", desc: "Открытый мир в Мексике.", specs: "Playground | 2021" },
    { id: 16, name: "Need for Speed Unbound", category: "Гонки", price: 2499, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1843860/header.jpg", desc: "Уличные гонки.", specs: "Criterion | 2022" },
    { id: 17, name: "Gran Turismo 7", category: "Гонки", price: 3299, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2161530/header.jpg", desc: "Реалистичный симулятор.", specs: "Polyphony | 2022" },
    { id: 18, name: "F1 23", category: "Гонки", price: 2199, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2108330/header.jpg", desc: "Официальная игра Ф-1.", specs: "EA Sports | 2023" },
    { id: 19, name: "Age of Empires IV", category: "Стратегии", price: 1999, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg", desc: "Легендарная RTS.", specs: "Relic | 2021" },
    { id: 20, name: "Civilization VI", category: "Стратегии", price: 1499, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg", desc: "Построй империю.", specs: "Firaxis | 2016" },
    { id: 21, name: "Total War: Warhammer III", category: "Стратегии", price: 2599, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1142710/header.jpg", desc: "Эпические сражения.", specs: "Creative Assembly | 2022" },
    { id: 22, name: "Resident Evil 4", category: "Хоррор", price: 2399, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg", desc: "Ремейк культового хоррора.", specs: "Capcom | 2023" },
    { id: 23, name: "Alan Wake 2", category: "Хоррор", price: 2799, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg", desc: "Психологический хоррор.", specs: "Remedy | 2023" },
    { id: 24, name: "Dead Space", category: "Хоррор", price: 2899, img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg", desc: "Космический хоррор.", specs: "Motive | 2023" }
];

// ========== СПОСОБЫ ОПЛАТЫ ==========
const paymentMethods = [
    { id: "card", name: "Банковская карта", icon: "fab fa-cc-visa", desc: "Visa, Mastercard, МИР", badge: "Мгновенно" },
    { id: "yoomoney", name: "ЮMoney", icon: "fas fa-ruble-sign", desc: "Электронный кошелёк", badge: "Без комиссии" },
    { id: "qiwi", name: "Qiwi", icon: "fas fa-wallet", desc: "Кошелёк Qiwi", badge: "Мгновенно" },
    { id: "sbp", name: "СБП", icon: "fas fa-university", desc: "Система быстрых платежей", badge: "0% комиссии" },
    { id: "crypto", name: "Криптовалюта", icon: "fab fa-bitcoin", desc: "Bitcoin, Ethereum", badge: "Анонимно" },
    { id: "cash", name: "При получении", icon: "fas fa-money-bill", desc: "Наличными курьеру", badge: "При доставке" }
];

let selectedPayment = null;
let pendingTotal = 0;

// ========== КОРЗИНА ==========
let cart = [];
let currentUser = null;
let users = JSON.parse(localStorage.getItem("neoplay_users")) || [];

function saveUsers() { localStorage.setItem("neoplay_users", JSON.stringify(users)); }
function findUserByEmail(email) { return users.find(u => u.email === email); }
function registerUser(name, email, password) {
    if (findUserByEmail(email)) return { success: false, message: "Email уже зарегистрирован" };
    const newUser = { id: Date.now(), name, email, password, cart: [] };
    users.push(newUser); saveUsers();
    return { success: true, user: newUser };
}
function loginUser(email, password) {
    const user = findUserByEmail(email);
    if (!user) return { success: false, message: "Пользователь не найден" };
    if (user.password !== password) return { success: false, message: "Неверный пароль" };
    return { success: true, user };
}
function saveCurrentUser(user) { sessionStorage.setItem("neoplay_current_user", JSON.stringify({ id: user.id, name: user.name, email: user.email })); }
function loadCurrentUser() {
    const saved = sessionStorage.getItem("neoplay_current_user");
    if (saved) {
        const userData = JSON.parse(saved);
        const fullUser = users.find(u => u.id === userData.id);
        if (fullUser) { currentUser = fullUser; return true; }
    }
    return false;
}
function updateAuthUI() {
    const span = document.getElementById("userNameDisplay");
    const btn = document.getElementById("authBtn");
    if (currentUser) { span.innerText = currentUser.name; btn.innerText = "Выйти"; }
    else { span.innerText = "Гость"; btn.innerText = "Войти"; }
}
function logout() { currentUser = null; sessionStorage.removeItem("neoplay_current_user"); updateAuthUI(); loadCart(); updateCartUI(); }

function loadCart() {
    if (currentUser) { cart = currentUser.cart || []; }
    else { const saved = localStorage.getItem("neoplay_guest_cart"); cart = saved ? JSON.parse(saved) : []; }
    updateCartUI();
}
function saveCart() {
    if (currentUser) { currentUser.cart = cart; saveUsers(); saveCurrentUser(currentUser); }
    else { localStorage.setItem("neoplay_guest_cart", JSON.stringify(cart)); }
}
function getSubtotal() { return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0); }

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.quantity++;
    else cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    saveCart(); updateCartUI();
    const btn = document.querySelector(`.btn-add[data-id="${product.id}"]`);
    if (btn) { const original = btn.innerHTML; btn.innerHTML = '<i class="fas fa-check"></i> Добавлено!'; setTimeout(() => btn.innerHTML = original, 800); }
}

function changeQuantity(id, delta) {
    const idx = cart.findIndex(item => item.id === id);
    if (idx !== -1) {
        const newQty = cart[idx].quantity + delta;
        if (newQty <= 0) cart.splice(idx, 1);
        else cart[idx].quantity = newQty;
        saveCart(); updateCartUI();
    }
}
function removeItem(id) { cart = cart.filter(item => item.id !== id); saveCart(); updateCartUI(); }
function clearCart() { if (cart.length === 0) return; if (confirm("Очистить корзину?")) { cart = []; saveCart(); updateCartUI(); } }

function updateCartUI() {
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    document.getElementById("cartCount").innerText = totalItems;
    document.getElementById("cartPreview").innerHTML = `${Math.floor(getSubtotal())} ₽`;
    const container = document.getElementById("cartItemsList");
    if (!container) return;
    if (cart.length === 0) { container.innerHTML = '<div class="empty-cart"><i class="fas fa-box-open"></i> Корзина пуста</div>'; }
    else {
        container.innerHTML = "";
        cart.forEach(item => {
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div class="cart-item-info"><div class="cart-item-title">${escapeHtml(item.name)}</div><div class="cart-item-price">${item.price} ₽ × ${item.quantity}</div></div>
                <div class="cart-item-controls"><button class="qty-minus" data-id="${item.id}">−</button><span class="cart-item-qty">${item.quantity}</span><button class="qty-plus" data-id="${item.id}">+</button><button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button></div>
            `;
            container.appendChild(div);
        });
        document.querySelectorAll(".qty-minus").forEach(btn => { btn.onclick = () => changeQuantity(parseInt(btn.dataset.id), -1); });
        document.querySelectorAll(".qty-plus").forEach(btn => { btn.onclick = () => changeQuantity(parseInt(btn.dataset.id), 1); });
        document.querySelectorAll(".remove-item").forEach(btn => { btn.onclick = () => removeItem(parseInt(btn.dataset.id)); });
    }
    document.getElementById("subtotal").innerText = `${Math.floor(getSubtotal())} ₽`;
    document.getElementById("total").innerText = `${Math.floor(getSubtotal())} ₽`;
}

// ========== ОФОРМЛЕНИЕ ЗАКАЗА С ВЫБОРОМ ОПЛАТЫ ==========
function openPaymentModal() {
    if (cart.length === 0) { alert("Корзина пуста! Добавьте товары."); return; }
    pendingTotal = getSubtotal();
    selectedPayment = null;
    renderPaymentMethods();
    document.getElementById("paymentModal").classList.add("active");
}

function renderPaymentMethods() {
    const container = document.getElementById("paymentMethodsContainer");
    container.innerHTML = "";
    paymentMethods.forEach(method => {
        const div = document.createElement("div");
        div.className = `payment-method ${selectedPayment === method.id ? "selected" : ""}`;
        div.onclick = () => selectPaymentMethod(method.id);
        div.innerHTML = `
            <div class="payment-icon"><i class="${method.icon}"></i></div>
            <div class="payment-info"><div class="payment-name">${method.name}</div><div class="payment-desc">${method.desc}</div></div>
            <div class="payment-badge">${method.badge}</div>
        `;
        container.appendChild(div);
    });
    document.getElementById("cardFormContainer").style.display = "none";
    document.getElementById("confirmPaymentBtn").style.display = "none";
}

function selectPaymentMethod(methodId) {
    selectedPayment = methodId;
    renderPaymentMethods();
    const cardFormContainer = document.getElementById("cardFormContainer");
    const confirmBtn = document.getElementById("confirmPaymentBtn");
    if (methodId === "card") {
        cardFormContainer.style.display = "block";
        cardFormContainer.innerHTML = `<div class="card-form"><input type="text" id="cardNumber" placeholder="Номер карты" maxlength="19"><input type="text" id="cardName" placeholder="Имя держателя"><div class="card-row"><input type="text" id="cardExpiry" placeholder="ММ/ГГ" maxlength="5"><input type="text" id="cardCvv" placeholder="CVV" maxlength="3"></div></div>`;
        confirmBtn.style.display = "block";
        confirmBtn.innerText = `Оплатить ${Math.floor(pendingTotal)} ₽`;
    } else {
        cardFormContainer.style.display = "none";
        confirmBtn.style.display = "block";
        const method = paymentMethods.find(m => m.id === methodId);
        confirmBtn.innerText = `Оплатить ${Math.floor(pendingTotal)} ₽ через ${method.name}`;
    }
}

function processPayment() {
    if (!selectedPayment) { alert("Выберите способ оплаты"); return; }
    let paymentMethodName = "", message = "";
    if (selectedPayment === "card") {
        const cardNum = document.getElementById("cardNumber")?.value || "";
        if (cardNum.length < 16) { alert("Введите корректный номер карты"); return; }
        paymentMethodName = "банковской карте";
        message = `💳 Оплата ${Math.floor(pendingTotal)} ₽ по карте ${cardNum.slice(-4)} прошла успешно!`;
    } else {
        const method = paymentMethods.find(m => m.id === selectedPayment);
        paymentMethodName = method.name;
        message = `✅ Оплата ${Math.floor(pendingTotal)} ₽ через ${method.name} прошла успешно!`;
    }
    alert(`✅ Заказ оформлен!\nСпособ оплаты: ${paymentMethodName}\n${message}\n\nЦифровые ключи будут отправлены на вашу почту.\nСпасибо за покупку в NeoPlay!`);
    cart = []; saveCart(); updateCartUI();
    document.getElementById("paymentModal").classList.remove("active");
    document.getElementById("cartModal").classList.remove("active");
}

// ========== КАТАЛОГ ==========
let currentCategory = "Все";
function renderCategories() {
    const categories = ["Все", ...new Set(products.map(p => p.category))];
    const container = document.getElementById("categoriesContainer");
    container.innerHTML = "";
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `cat-btn ${currentCategory === cat ? "active" : ""}`;
        btn.innerText = cat;
        btn.onclick = () => { currentCategory = cat; renderCategories(); renderCatalog(); };
        container.appendChild(btn);
    });
}
function renderCatalog() {
    const filtered = currentCategory === "Все" ? products : products.filter(p => p.category === currentCategory);
    const container = document.getElementById("catalogContainer");
    container.innerHTML = "";
    filtered.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img class="product-img" src="${prod.img}" onerror="this.src='https://placehold.co/400x200/1e1f2c/ffb347?text=No+Image'">
            <div class="product-category-badge">${prod.category}</div>
            <div class="product-title">${escapeHtml(prod.name)}</div>
            <div class="product-price">${prod.price === 0 ? "Бесплатно" : prod.price + " ₽"}</div>
            <div class="card-buttons"><button class="btn-add" data-id="${prod.id}"><i class="fas fa-cart-plus"></i> В корзину</button><button class="btn-details" data-id="${prod.id}"><i class="fas fa-info-circle"></i> Описание</button></div>
        `;
        container.appendChild(card);
    });
    document.querySelectorAll(".btn-add").forEach(btn => { btn.onclick = (e) => { e.stopPropagation(); const product = products.find(p => p.id == btn.dataset.id); if (product) addToCart(product); }; });
    document.querySelectorAll(".btn-details").forEach(btn => { btn.onclick = (e) => { e.stopPropagation(); const product = products.find(p => p.id == btn.dataset.id); if (product) showGameModal(product); }; });
    document.querySelectorAll(".product-card").forEach((card, idx) => { card.onclick = () => showGameModal(filtered[idx]); });
}
function showGameModal(product) {
    document.getElementById("gameTitle").innerText = product.name;
    document.getElementById("gameImg").src = product.img;
    document.getElementById("gameCategory").innerText = product.category;
    document.getElementById("gameDesc").innerHTML = product.desc;
    document.getElementById("gameSpecs").innerHTML = product.specs;
    document.getElementById("gamePrice").innerHTML = product.price === 0 ? "Бесплатно" : product.price + " ₽";
    document.getElementById("gameModal").classList.add("active");
}
function escapeHtml(str) { return str.replace(/[&<>]/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;' }[m])); }

// ========== УПРАВЛЕНИЕ МОДАЛКАМИ ==========
let isLoginMode = true;
document.getElementById("openCartBtn").onclick = () => { updateCartUI(); document.getElementById("cartModal").classList.add("active"); };
document.getElementById("closeCartBtn").onclick = () => document.getElementById("cartModal").classList.remove("active");
document.getElementById("closeGameBtn").onclick = () => document.getElementById("gameModal").classList.remove("active");
document.getElementById("clearCartBtn").onclick = clearCart;
document.getElementById("checkoutBtn").onclick = openPaymentModal;
document.getElementById("closePaymentBtn").onclick = () => document.getElementById("paymentModal").classList.remove("active");
document.getElementById("confirmPaymentBtn").onclick = processPayment;
document.getElementById("authBtn").onclick = () => { if (currentUser) logout(); else document.getElementById("authModal").classList.add("active"); };
document.getElementById("closeAuthBtn").onclick = () => document.getElementById("authModal").classList.remove("active");
document.getElementById("switchAuthBtn").onclick = () => {
    isLoginMode = !isLoginMode;
    document.getElementById("authModalTitle").innerText = isLoginMode ? "Вход в аккаунт" : "Регистрация";
    document.getElementById("authSubmitBtn").innerText = isLoginMode ? "Войти" : "Зарегистрироваться";
    document.getElementById("switchAuthBtn").innerText = isLoginMode ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти";
    document.getElementById("authName").style.display = isLoginMode ? "none" : "block";
};
document.getElementById("authSubmitBtn").onclick = () => {
    const name = document.getElementById("authName").value.trim();
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const errorDiv = document.getElementById("authError");
    if (!email || !password) { errorDiv.innerText = "Заполните email и пароль"; return; }
    if (isLoginMode) {
        const res = loginUser(email, password);
        if (res.success) { currentUser = res.user; saveCurrentUser(currentUser); updateAuthUI(); document.getElementById("authModal").classList.remove("active"); errorDiv.innerText = ""; loadCart(); }
        else errorDiv.innerText = res.message;
    } else {
        if (!name) { errorDiv.innerText = "Введите имя пользователя"; return; }
        const res = registerUser(name, email, password);
        if (res.success) { currentUser = res.user; saveCurrentUser(currentUser); updateAuthUI(); document.getElementById("authModal").classList.remove("active"); errorDiv.innerText = ""; loadCart(); }
        else errorDiv.innerText = res.message;
    }
    document.getElementById("authName").value = "";
    document.getElementById("authEmail").value = "";
    document.getElementById("authPassword").value = "";
};
document.getElementById("authName").style.display = "none";
window.onclick = (e) => { if (e.target.classList.contains("modal")) e.target.classList.remove("active"); };

// ========== ЗАПУСК ПРИЛОЖЕНИЯ ==========
loadCurrentUser();
updateAuthUI();
renderCategories();
renderCatalog();
loadCart();