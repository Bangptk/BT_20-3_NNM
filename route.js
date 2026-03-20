const express = require('express');
const router = express.Router();

// Import các hàm controller mà tui đã hướng dẫn bạn viết ở trên
// (Giả sử bạn lưu các hàm đó trong file inventory.controller.js)
const inventoryController = require('./inventory.controller'); 

// ==========================================
// CÁC ROUTES THEO YÊU CẦU BÀI TẬP
// ==========================================

// 1. Tạo product (sẽ tự động tạo 1 inventory tương ứng)
router.post('/product', inventoryController.createProduct);

// 2. Get all & Get inventory by ID (có join/populate với product)
router.get('/inventory', inventoryController.getAllInventories);
router.get('/inventory/:id', inventoryController.getInventoryById);

// 3. Các thao tác cập nhật kho hàng (Tất cả đều dùng method POST theo đề bài)
// Add_stock ({product, quantity}) - Tăng stock
router.post('/inventory/add-stock', inventoryController.addStock);

// Remove_stock ({product, quantity}) - Giảm stock
router.post('/inventory/remove-stock', inventoryController.removeStock);

// reservation ({product, quantity}) - Giảm stock và tăng reserved
router.post('/inventory/reservation', inventoryController.reservation);

// sold ({product, quantity}) - Giảm reservation và tăng soldCount
router.post('/inventory/sold', inventoryController.sold);

module.exports = router;