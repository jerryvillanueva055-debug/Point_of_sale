<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern POS System</title>

    <link rel="stylesheet" href="style.css">

    <link href="https://cdn.boxicons.com/fonts/basic/boxicons.min.css" rel="stylesheet">
</head>
<body>

<div class="screen-wrap">

    <div class="pos-shell">

        <!-- SIDEBAR -->
        <aside class="sidebar">
            <div class="brand-icon">
                <i class='bx bx-store-alt'></i>
            </div>

            <div class="sidebar-decoration">
                <div class="side-dot"></div>
                <div class="side-line"></div>
                <div class="side-label">POS</div>
            </div>

            <div class="sidebar-bottom">
                <button class="menu-btn"><i class='bx bx-log-out'></i></button>
            </div>
         </aside>

        <!-- MAIN PANEL -->
        <main class="main-panel">

            <!-- TOP BAR -->
            <div class="top-bar">

                <div>
                    <h1>Fuentes & Villanueva</h1>
                    <p id="currentDate">
                        Wednesday, May 6, 2026
                    </p>
                </div>

                <div class="search-box">
                    <i class='bx bx-search'></i>

                    <input
                        type="text"
                        id="searchInput"
                        placeholder="Search for food, coffee, etc..."
                    >
                </div>

            </div>

            <!-- CATEGORY TABS -->
            <div class="tabs" id="tabs">

                <button class="tab active" data-category="All">
                    All
                </button>

                <button class="tab" data-category="Hot Dishes">
                    Hot Dishes
                </button>

                <button class="tab" data-category="Cold Dishes">
                    Cold Dishes
                </button>

                <button class="tab" data-category="Soup">
                    Soup
                </button>

                <button class="tab" data-category="Grill">
                    Grill
                </button>

                <button class="tab" data-category="Appetizer">
                    Appetizer
                </button>

                <button class="tab" data-category="Dessert">
                    Dessert
                </button>

            </div>

            <!-- SECTION HEADER -->
            <div class="section-header">
                <h2>Choose Dishes</h2>
            </div>

            <!-- PRODUCT SLIDER -->
            <div class="product-slider-wrap">

                <!-- LEFT BUTTON -->
                <button class="scroll-btn left" id="scrollLeft">
                    <i class='bx bx-chevron-left'></i>
                </button>

                <!-- PRODUCTS -->
                <div class="product-grid" id="productGrid"></div>

                <!-- RIGHT BUTTON -->
                <button class="scroll-btn right" id="scrollRight">
                    <i class='bx bx-chevron-right'></i>
                </button>

            </div>

        </main>

        <!-- ORDER PANEL -->
        <aside class="order-panel">

            <!-- CASHIER -->
            <div class="order-top">

                <div class="cashier-card">

                    <div class="cashier-avatar">
                        JF
                    </div>

                    <div>
                        <h3>Jerry & Renielle</h3>
                        <p>Cashier Team</p>
                    </div>

                </div>

                <div class="time-box" id="currentTime">
                    01:30 AM
                </div>

            </div>

            <!-- SERVICE BUTTONS -->
            <div class="service-buttons">

                <button class="service-btn active">
                    Dine In
                </button>

                <button class="service-btn">
                    To Go
                </button>

                <button class="service-btn">
                    Delivery
                </button>

            </div>

            <!-- ORDER HEADER -->
            <div class="order-title-row">
                <span>Item</span>
                <span>Qty</span>
                <span>Price</span>
            </div>

            <!-- CART -->
            <div class="cart-items" id="cartItems"></div>

            <!-- SUMMARY -->
            <div class="summary">

                <div class="summary-row">
                    <span>Subtotal</span>
                    <span id="subtotal">₱ 0.00</span>
                </div>

                <div class="summary-row">
                    <span>Tax</span>
                    <span id="tax">₱ 0.00</span>
                </div>

                <div class="summary-row total-row">
                    <span>Total</span>
                    <span id="total">₱ 0.00</span>
                </div>

            </div>

            <!-- PAYMENT BUTTON -->
            <button id="checkoutBtn" class="pay-btn">
                Continue to Payment
            </button>

        </aside>

    </div>

</div>

<script src="script.js"></script>

</body>
</html>