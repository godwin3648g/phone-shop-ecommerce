CREATE DATABASE phone_shop;
USE phone_shop;

-- USERS
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(100)
);

-- PRODUCTS
CREATE TABLE phones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    price INT,
    image VARCHAR(255)
);

INSERT INTO phones (name, price, image) VALUES
('iPhone 14', 79999, 'iphone14.jpg'),
('iPhone 13', 69999, 'iphone13.jpg'),
('Samsung S23', 74999, 's23.jpg'),
('Samsung S22', 64999, 's22.jpg'),
('OnePlus 12', 65999, 'oneplus12.jpg'),
('OnePlus 11', 58999, 'oneplus11.jpg'),
('Pixel 8', 70999, 'pixel8.jpg'),
('Pixel 7', 60999, 'pixel7.jpg'),
('Xiaomi 13', 55999, 'xiaomi13.jpg'),
('Xiaomi 12', 48999, 'xiaomi12.jpg'),
('Realme GT 5', 42999, 'realmegt5.jpg'),
('Vivo X90', 63999, 'vivox90.jpg'),
('Oppo Find X5', 67999, 'oppo.jpg'),
('Nothing Phone 2', 44999, 'nothing2.jpg'),
('Motorola Edge 40', 29999, 'motoedge40.jpg');
