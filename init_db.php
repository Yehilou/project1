<?php
header('Content-Type: text/plain; charset=utf-8');

$servername = "sql302.infinityfree.com";
$username = "if0_42688433";
$password = "G6Gr69xp0v0SD0";
$dbname = "if0_42688433_yehielallal";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
echo "Connected successfully to the database.\n";

// Set charset to utf8mb4
$conn->set_charset("utf8mb4");

// Create table SQL
$sql_table = "CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    image VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    screen VARCHAR(255) NOT NULL,
    processor VARCHAR(255) NOT NULL,
    storage VARCHAR(255) NOT NULL,
    camera VARCHAR(255) NOT NULL,
    battery VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

if ($conn->query($sql_table) === TRUE) {
    echo "Table 'products' created or already exists.\n";
} else {
    die("Error creating table: " . $conn->error);
}

// Clear table before seeding to avoid duplicates
$conn->query("TRUNCATE TABLE products");

// Seed products
$products = [
    [
        'name' => 'iPhone 15 Pro Max',
        'brand' => 'apple',
        'price' => 4999,
        'image' => 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
        'description' => 'מכשיר הדגל החזק ביותר של Apple, בעל גוף טיטניום עמיד וקל משקל, מעבד A17 Pro העוצמתי ומערכת מצלמות מקצועית.',
        'screen' => '"6.7 Super Retina XDR OLED',
        'processor' => 'A17 Pro Chip',
        'storage' => '256GB / 512GB / 1TB',
        'camera' => '48MP Main + 12MP Telephoto + 12MP Ultra Wide',
        'battery' => 'עד 29 שעות ניגון וידאו'
    ],
    [
        'name' => 'Samsung Galaxy S24 Ultra',
        'brand' => 'samsung',
        'price' => 4799,
        'image' => 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
        'description' => 'מכשיר הדגל של סמסונג עם עט S-Pen מובנה, מסך בהיר במיוחד, מצלמת 200MP מטורפת ויכולות בינה מלאכותית (Galaxy AI) מתקדמות.',
        'screen' => '"6.8 Dynamic AMOLED 2X, 120Hz',
        'processor' => 'Snapdragon 8 Gen 3 for Galaxy',
        'storage' => '256GB / 512GB / 1TB',
        'camera' => '200MP + 50MP + 12MP + 10MP',
        'battery' => '5000mAh עם טעינה מהירה 45W'
    ],
    [
        'name' => 'Google Pixel 8 Pro',
        'brand' => 'google',
        'price' => 3899,
        'image' => 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80',
        'description' => 'חוויית האנדרואיד הטהורה והחכמה ביותר. מעבד Tensor G3, שילובי AI מדהימים לעריכת תמונות ומצלמה שזוכה לשבחים בכל העולם.',
        'screen' => '"6.7 LTPO OLED, 120Hz',
        'processor' => 'Google Tensor G3',
        'storage' => '128GB / 256GB / 512GB',
        'camera' => '50MP Main + 48MP Telephoto + 48MP Ultra Wide',
        'battery' => '5050mAh עם טעינה אלחוטית'
    ],
    [
        'name' => 'Xiaomi 14 Ultra',
        'brand' => 'xiaomi',
        'price' => 4199,
        'image' => 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80',
        'description' => 'ענק הצילום מבית שיאומי בשיתוף פעולה עם Leica. מציג חיישן צילום ענק בגודל 1 אינץ\' ומסך מעוקל מרהיב.',
        'screen' => '"6.73 LTPO AMOLED, 120Hz',
        'processor' => 'Snapdragon 8 Gen 3',
        'storage' => '512GB',
        'camera' => '50MP (1" Sensor) + 50MP + 50MP + 50MP Leica',
        'battery' => '5000mAh עם טעינה סופר מהירה 90W'
    ],
    [
        'name' => 'iPhone 15',
        'brand' => 'apple',
        'price' => 3399,
        'image' => 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80',
        'description' => 'האייפון המעוצב לכולם, עכשיו עם Dynamic Island, מצלמת 48 מגה-פיקסל משופרת וחיבור USB-C אוניברסלי.',
        'screen' => '"6.1 Super Retina XDR OLED',
        'processor' => 'A16 Bionic Chip',
        'storage' => '128GB / 256GB / 512GB',
        'camera' => '48MP Main + 12MP Ultra Wide',
        'battery' => 'עד 20 שעות ניגון וידאו'
    ],
    [
        'name' => 'Samsung Galaxy A55 5G',
        'brand' => 'samsung',
        'price' => 1549,
        'image' => 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=600&auto=format&fit=crop&q=80',
        'description' => 'הסמארטפון המוביל בקטגוריית הביניים של סמסונג. מספק עיצוב יוקרתי עם גב זכוכית, עמידות למים IP67 ומסך AMOLED מרהיב.',
        'screen' => '"6.6 Super AMOLED, 120Hz',
        'processor' => 'Exynos 1480',
        'storage' => '128GB / 256GB',
        'camera' => '50MP Main + 12MP Ultra Wide + 5M Macro',
        'battery' => '5000mAh עם טעינה 25W'
    ],
    [
        'name' => 'Google Pixel 8a',
        'brand' => 'google',
        'price' => 2099,
        'image' => 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80',
        'description' => 'כל יתרונות ה-AI והצילום המפורסמים של פיקסל במחיר נוח ונגיש במיוחד, עם שבע שנות עדכוני אבטחה מובטחים.',
        'screen' => '"6.1 OLED, 120Hz',
        'processor' => 'Google Tensor G3',
        'storage' => '128GB / 256GB',
        'camera' => '64MP Main + 13MP Ultra Wide',
        'battery' => '4492mAh עם טעינה חכמה'
    ],
    [
        'name' => 'Xiaomi Redmi Note 13 Pro',
        'brand' => 'xiaomi',
        'price' => 1199,
        'image' => 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80',
        'description' => 'חבילה מנצחת של מפרט גבוה במחיר תקציבי. מצלמת 200MP מדהימה, מסך AMOLED סופר-חד וטעינה מהירה במיוחד.',
        'screen' => '"6.67 AMOLED, 120Hz',
        'processor' => 'MediaTek Helio G99-Ultra',
        'storage' => '256GB / 512GB',
        'camera' => '200MP Main + 8MP Wide + 2MP Macro',
        'battery' => '5000mAh עם טעינה סופר מהירה 67W'
    ]
];

$stmt = $conn->prepare("INSERT INTO products (name, brand, price, image, description, screen, processor, storage, camera, battery) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

foreach ($products as $p) {
    $stmt->bind_param("ssisssssss", 
        $p['name'], 
        $p['brand'], 
        $p['price'], 
        $p['image'], 
        $p['description'], 
        $p['screen'], 
        $p['processor'], 
        $p['storage'], 
        $p['camera'], 
        $p['battery']
    );
    $stmt->execute();
}

echo "Successfully seeded " . count($products) . " products.\n";

$stmt->close();
$conn->close();
?>
