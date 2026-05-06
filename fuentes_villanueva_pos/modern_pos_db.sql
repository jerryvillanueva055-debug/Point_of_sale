CREATE DATABASE IF NOT EXISTS modern_pos_db;
USE modern_pos_db;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category_name VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    stock INT NOT NULL DEFAULT 0,
    image_url VARCHAR(255) DEFAULT NULL
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_date DATETIME NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    service_type VARCHAR(50) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    tax DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    quantity INT NOT NULL DEFAULT 1,
    line_total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id) REFERENCES orders(id)
        ON DELETE CASCADE
);

INSERT INTO products (product_name, category_name, price, stock, image_url) VALUES
('Chicken Ramen', 'Hot Dishes', 120.00, 25, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=300&fit=crop'),
('Beef Rice Bowl', 'Hot Dishes', 145.00, 18, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop'),
('Iced Coffee', 'Cold Dishes', 85.00, 40, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop'),
('Mango Shake', 'Cold Dishes', 95.00, 30, 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=300&h=300&fit=crop'),
('Creamy Mushroom Soup', 'Soup', 75.00, 20, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=300&fit=crop'),
('Grilled Chicken', 'Grill', 160.00, 15, 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=300&h=300&fit=crop'),
('Spring Rolls', 'Appetizer', 90.00, 22, 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=300&fit=crop'),
('Chocolate Cake', 'Dessert', 110.00, 12, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop');
