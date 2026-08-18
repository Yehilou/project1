<?php
header('Content-Type: application/json; charset=utf-8');
// Allow CORS for local debugging if needed
header('Access-Control-Allow-Origin: *');

$servername = "sql302.infinityfree.com";
$username = "if0_42688433";
$password = "G6Gr69xp0v0SD0";
$dbname = "if0_42688433_yehielallal";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode(["error" => "Connection failed: " . $conn->connect_error]);
    exit();
}

// Set charset to utf8mb4
$conn->set_charset("utf8mb4");

$sql = "SELECT id, name, brand, price, image, description, screen, processor, storage, camera, battery FROM products";
$result = $conn->query($sql);

$products = [];

if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        // Parse specs structure to match frontend expectations
        $products[] = [
            'id' => (int)$row['id'],
            'name' => $row['name'],
            'brand' => $row['brand'],
            'price' => (int)$row['price'],
            'image' => $row['image'],
            'description' => $row['description'],
            'specs' => [
                'screen' => $row['screen'],
                'processor' => $row['processor'],
                'storage' => $row['storage'],
                'camera' => $row['camera'],
                'battery' => $row['battery']
            ]
        ];
    }
}

echo json_encode($products, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

$conn->close();
?>
