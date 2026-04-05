-- Script tạo Database cho hệ thống bán nước hoa
CREATE DATABASE PerfumeDB;
GO

USE PerfumeDB;
GO

-- Bảng Người dùng
CREATE TABLE Users (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(50) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(MAX) NOT NULL,
    Role NVARCHAR(20) NOT NULL DEFAULT 'User' -- 'Admin' hoặc 'User'
);

-- Bảng Sản phẩm nước hoa
CREATE TABLE Products (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Brand NVARCHAR(50) NOT NULL,
    Price DECIMAL(18, 2) NOT NULL,
    Quantity INT NOT NULL DEFAULT 0,
    Description NVARCHAR(MAX),
    Image NVARCHAR(MAX)
);

-- Bảng Đơn hàng
CREATE TABLE Orders (
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    TotalPrice DECIMAL(18, 2) NOT NULL,
    OrderDate DATETIME DEFAULT GETDATE(),
    Status NVARCHAR(50) DEFAULT 'Pending', -- 'Pending', 'Processing', 'Shipped', 'Cancelled'
    FOREIGN KEY (UserId) REFERENCES Users(Id)
);

-- Bảng Chi tiết đơn hàng
CREATE TABLE OrderDetails (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrderId INT NOT NULL,
    ProductId INT NOT NULL,
    Quantity INT NOT NULL,
    Price DECIMAL(18, 2) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES Orders(Id),
    FOREIGN KEY (ProductId) REFERENCES Products(Id)
);

-- Chèn dữ liệu mẫu
INSERT INTO Users (Username, PasswordHash, Role) VALUES ('admin', 'admin123', 'Admin');
INSERT INTO Products (Name, Brand, Price, Quantity, Description, Image) VALUES 
('Bleu de Chanel', 'Chanel', 150, 50, 'Hương thơm nam tính, sang trọng.', 'https://picsum.photos/seed/chanel/400/400'),
('Sauvage', 'Dior', 120, 30, 'Hương thơm hoang dã, tươi mát.', 'https://picsum.photos/seed/dior/400/400');
