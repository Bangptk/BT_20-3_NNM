const express = require('express');
const mongoose = require('mongoose');
const app = express();

// 1. Middleware để đọc dữ liệu JSON từ request body (Postman gửi lên)
app.use(express.json());

// 2. Chuỗi kết nối MongoDB (Local)
// 'inventory_db' là tên database, nó sẽ tự tạo nếu chưa có
const mongoURI = 'mongodb://127.0.0.1:27017/inventory_db';

mongoose.connect(mongoURI)
    .then(() => {
        console.log('--- ✅ Kết nối MongoDB thành công! ---');
    })
    .catch((err) => {
        console.error('--- ❌ Lỗi kết nối MongoDB: ---', err);
    });

// 3. Import Routes (Giả sử bạn để file routes.js cùng thư mục)
// Nếu bạn chưa tách file, có thể viết tạm logic vào đây, 
// nhưng nên tách ra cho chuyên nghiệp để nộp bài nhé.
const inventoryRoutes = require('./routes'); 
app.use('/api', inventoryRoutes);

// 4. Route kiểm tra server (Optional)
app.get('/', (req, res) => {
    res.send('Server đang chạy ổn định nè!');
});

// 5. Khởi chạy Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`--- 🚀 Server đang chạy tại: http://localhost:${PORT} ---`);
    console.log(`--- 💡 Test API trên Postman tại: http://localhost:${PORT}/api/... ---`);
});