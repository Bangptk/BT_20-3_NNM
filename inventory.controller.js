const mongoose = require('mongoose');

// Định nghĩa Schema ngay trong file này cho tiện (hoặc import từ file models riêng)
const inventorySchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
    stock: { type: Number, min: 0, default: 0 },
    reserved: { type: Number, min: 0, default: 0 },
    soldCount: { type: Number, min: 0, default: 0 }
});
const Inventory = mongoose.model('Inventory', inventorySchema);

// --- CÁC HÀM XỬ LÝ LOGIC ---

// 1. Tạo mới (Khi tạo product - ở đây giả lập nhận productId từ body)
exports.createInventory = async (req, res) => {
    try {
        const { productId } = req.body;
        const newInv = await Inventory.create({ product: productId });
        res.status(201).json(newInv);
    } catch (error) {
        res.status(400).json({ message: "Lỗi tạo inventory: " + error.message });
    }
};

// 2. Get All (Có populate giả định đã có model Product)
exports.getAllInventories = async (req, res) => {
    const data = await Inventory.find(); // Thêm .populate('product') nếu bạn đã tạo model Product riêng
    res.json(data);
};

// 3. Add Stock (Tăng stock)
exports.addStock = async (req, res) => {
    const { product, quantity } = req.body;
    const result = await Inventory.findOneAndUpdate(
        { product },
        { $inc: { stock: quantity } },
        { new: true }
    );
    res.json(result);
};

// 4. Remove Stock (Giảm stock)
exports.removeStock = async (req, res) => {
    const { product, quantity } = req.body;
    const inv = await Inventory.findOne({ product });
    if (!inv || inv.stock < quantity) return res.status(400).json({ message: "Không đủ hàng để trừ!" });
    
    inv.stock -= quantity;
    await inv.save();
    res.json(inv);
};

// 5. Reservation (Stock -> Reserved)
exports.reservation = async (req, res) => {
    const { product, quantity } = req.body;
    const inv = await Inventory.findOne({ product });
    if (!inv || inv.stock < quantity) return res.status(400).json({ message: "Kho không đủ để giữ chỗ!" });

    inv.stock -= quantity;
    inv.reserved += quantity;
    await inv.save();
    res.json(inv);
};

// 6. Sold (Reserved -> SoldCount)
exports.sold = async (req, res) => {
    const { product, quantity } = req.body;
    const inv = await Inventory.findOne({ product });
    if (!inv || inv.reserved < quantity) return res.status(400).json({ message: "Lỗi: Số lượng giữ chỗ không đủ để bán!" });

    inv.reserved -= quantity;
    inv.soldCount += quantity;
    await inv.save();
    res.json(inv);
};