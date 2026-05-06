<?php
include 'db.php';

header('Content-Type: application/json');

try {

    $stmt = $conn->query("
        SELECT
            products.id,
            products.product_name,
            categories.category_name,
            products.price,
            products.stock,
            products.image_url
        FROM products

        JOIN categories
            ON products.category_id = categories.id

        ORDER BY products.id ASC
    ");

    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($products);

} catch (PDOException $e) {

    echo json_encode([
        "error" => $e->getMessage()
    ]);
}
?>