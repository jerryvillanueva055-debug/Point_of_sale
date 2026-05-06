<?php
include 'db.php';

header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

try {
    $conn->beginTransaction();

    $service_type = $data['service_type'];
    $subtotal = $data['subtotal'];
    $tax = $data['tax'];
    $total = $data['total'];
    $items = $data['items'];

    $stmt = $conn->prepare("
        INSERT INTO orders 
        (order_date, service_type, subtotal, tax, total_amount)
        VALUES 
        (NOW(), ?, ?, ?, ?)
    ");

    $stmt->execute([
        $service_type,
        $subtotal,
        $tax,
        $total
    ]);

    $order_id = $conn->lastInsertId();

    $itemStmt = $conn->prepare("
        INSERT INTO order_items
        (order_id, product_id, product_name, price, quantity, line_total)
        VALUES
        (?, ?, ?, ?, ?, ?)
    ");

    foreach ($items as $item) {
        $line_total = $item['price'] * $item['quantity'];

        $itemStmt->execute([
            $order_id,
            $item['id'],
            $item['product_name'],
            $item['price'],
            $item['quantity'],
            $line_total
        ]);
    }

    $conn->commit();

    echo json_encode([
        "success" => true,
        "order_id" => $order_id
    ]);

} catch (PDOException $e) {
    $conn->rollBack();

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}
?>