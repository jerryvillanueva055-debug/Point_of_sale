const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");

const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");

const checkoutBtn = document.getElementById("checkoutBtn");

const searchInput = document.getElementById("searchInput");

const tabs = document.querySelectorAll(".tab");

const serviceButtons = document.querySelectorAll(".service-btn");

const scrollLeft = document.getElementById("scrollLeft");
const scrollRight = document.getElementById("scrollRight");

let allProducts = [];
let cart = [];

let activeCategory = "All";
let activeService = "Dine In";

/* FORMAT PESO */
function formatPeso(value){
    return `₱ ${Number(value).toFixed(2)}`;
}

/* DATE & TIME */
function setDateTime(){

    const now = new Date();

    document.getElementById("currentDate").textContent =
        now.toLocaleDateString("en-US",{
            weekday:"long",
            year:"numeric",
            month:"short",
            day:"numeric"
        });

    document.getElementById("currentTime").textContent =
        now.toLocaleTimeString("en-US",{
            hour:"2-digit",
            minute:"2-digit"
        });
}

/* LOAD PRODUCTS */
async function loadProducts(){

    try{

        const response = await fetch("fetch_products.php");

        const data = await response.json();

        allProducts = data;

        renderProducts();

    }catch(error){

        productGrid.innerHTML = `
            <div class="empty-cart">
                Failed to load products.
            </div>
        `;
    }
}

/* RENDER PRODUCTS */
function renderProducts(){

    const keyword = searchInput.value.toLowerCase();

    const filtered = allProducts.filter(product => {

        const matchCategory =
            activeCategory === "All" ||
            product.category_name === activeCategory;

        const matchSearch =
            product.product_name
            .toLowerCase()
            .includes(keyword);

        return matchCategory && matchSearch;
    });

    /* NO PRODUCTS */
    if(filtered.length === 0){

        productGrid.innerHTML = `
            <div class="empty-cart">
                No products found.
            </div>
        `;

        return;
    }

    /* PRODUCT CARDS */
    productGrid.innerHTML = filtered.map(product => `

        <div class="product-card">

            <img
                class="product-image"
                src="${product.image_url || 'https://via.placeholder.com/120'}"
                alt="${product.product_name}"
            >

            <h3 class="product-name">
                ${product.product_name}
            </h3>

            <div class="product-price">
                ${formatPeso(product.price)}
            </div>

            <button
                class="add-btn"
                onclick='addToCart(${JSON.stringify(product).replace(/'/g,"&apos;")})'
            >
                Add to Cart
            </button>

        </div>

    `).join("");
}

/* ADD TO CART */
function addToCart(product){

    const existing = cart.find(item => item.id == product.id);

    if(existing){

        existing.quantity += 1;

    }else{

        cart.push({
            id:product.id,
            product_name:product.product_name,
            price:parseFloat(product.price),
            image_url:product.image_url || "https://via.placeholder.com/120",
            quantity:1
        });
    }

    renderCart();
}

/* REMOVE ITEM */
function removeFromCart(id){

    cart = cart.filter(item => item.id != id);

    renderCart();
}

/* RENDER CART */
function renderCart(){

    if(cart.length === 0){

        cartItems.innerHTML = `
            <div class="empty-cart">
                No items added yet.
            </div>
        `;

        updateSummary();

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div class="cart-item-top">

                <div class="item-info">

                    <img
                        src="${item.image_url}"
                        class="item-thumb"
                        alt="${item.product_name}"
                    >

                    <div>

                        <div class="item-name">
                            ${item.product_name}
                        </div>

                        <div class="item-price-small">
                            ${formatPeso(item.price)}
                        </div>

                    </div>

                </div>

                <div class="qty-box">
                    ${item.quantity}
                </div>

                <div class="line-total">
                    ${formatPeso(item.price * item.quantity)}
                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${item.id})"
                >
                    🗑
                </button>

            </div>

        </div>

    `).join("");

    updateSummary();
}

/* SUMMARY */
function updateSummary(){

    const subtotal =
        cart.reduce((sum,item)=>
            sum + (item.price * item.quantity),0);

    const tax = subtotal * 0.05;

    const total = subtotal + tax;

    subtotalEl.textContent = formatPeso(subtotal);

    taxEl.textContent = formatPeso(tax);

    totalEl.textContent = formatPeso(total);
}

/* CATEGORY TABS */
tabs.forEach(tab => {

    tab.addEventListener("click",()=>{

        tabs.forEach(t => t.classList.remove("active"));

        tab.classList.add("active");

        activeCategory = tab.dataset.category;

        renderProducts();

        setTimeout(()=>{

            productGrid.scrollTo({
                left:0,
                behavior:"smooth"
            });

        },100);
    });
});

/* SEARCH */
searchInput.addEventListener("input",()=>{

    renderProducts();

    setTimeout(()=>{

        productGrid.scrollTo({
            left:0,
            behavior:"smooth"
        });

    },100);
});

/* SERVICE BUTTONS */
serviceButtons.forEach(btn => {

    btn.addEventListener("click",()=>{

        serviceButtons.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        activeService = btn.textContent.trim();
    });
});

/* HORIZONTAL PRODUCT SCROLL */
scrollLeft.addEventListener("click",()=>{

    productGrid.scrollBy({
        left:-520,
        behavior:"smooth"
    });
});

scrollRight.addEventListener("click",()=>{

    productGrid.scrollBy({
        left:520,
        behavior:"smooth"
    });
});

/* CHECKOUT */
checkoutBtn.addEventListener("click", async ()=>{

    if(cart.length === 0){

        showNotification("Your cart is empty.", "warning");

        return;
    }

    const subtotal =
        cart.reduce((sum,item)=>
            sum + item.price * item.quantity,0);

    const tax = subtotal * 0.05;

    const total = subtotal + tax;

    const payload = {
    service_type: activeService,
    subtotal: subtotal,
    tax: tax,
    total: total,
    items: cart
   };

    try{

        const response = await fetch("save_order.php",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(payload)
        });

        const result = await response.json();

        if(result.success){

           showNotification(`Payment successful! Order #${result.order_id}`, "success");

            cart = [];

            renderCart();

        }else{

            showNotification("Something went wrong while saving the order.", "error");
        }

    }catch(error){

        showNotification("Unable to process payment. Please try again.", "error");
    }
});

/* INIT */
setDateTime();

loadProducts();

renderCart();
/* CUSTOM NOTIFICATION */
function showNotification(message, type = "success") {

    const oldNotif = document.querySelector(".custom-notification");

    if(oldNotif){
        oldNotif.remove();
    }

    const notif = document.createElement("div");

    notif.className = `custom-notification ${type}`;

    notif.innerHTML = `
        <div class="notif-icon">
            ${
                type === "success"
                ? "✓"
                : type === "error"
                ? "✕"
                : "!"
            }
        </div>

        <div class="notif-message">
            ${message}
        </div>
    `;

    document.body.appendChild(notif);

    setTimeout(() => {
        notif.classList.add("show");
    }, 50);

    setTimeout(() => {

        notif.classList.remove("show");

        setTimeout(() => {
            notif.remove();
        }, 300);

    }, 2500);
}