var express = require('express');
var router = express.Router();
let orderModel = require('../schemas/orders');
let cartModel = require('../schemas/cart');
let inventoryModel = require('../schemas/inventories');
let { checkLogin, checkRole } = require('../utils/authHandler');

router.post('/checkout', checkLogin, async function (req, res, next) {
    try {
        // 1. Lấy giỏ hàng của user
        let cart = await cartModel.findOne({ user: req.userId });
        if (!cart || cart.items.length === 0) {
            return res.status(400).send({ message: "Giỏ hàng trống" });
        }

        // 2. Chuyển đổi sản phẩm, bắt giá trị thực & kiểm tra số lượng tồn kho
        let orderItems = [];
        let totalAmount = 0;
        
        let productModel = require('../schemas/products');
        
        for (let item of cart.items) {
            let inventory = await inventoryModel.findOne({ product: item.product });
            if (!inventory || inventory.quantity < item.quantity) {
                return res.status(400).send({ message: `Sản phẩm này không đủ tồn kho` });
            }
            
            // Lấy giá chuẩn thời gian thực từ Database
            let productRecord = await productModel.findById(item.product);
            if(!productRecord) return res.status(400).send({ message: "Sản phẩm không tồn tại" });
            
            let price = productRecord.price;
            let subtotal = price * item.quantity;
            
            orderItems.push({
                product: item.product,
                quantity: item.quantity,
                price: price,
                subtotal: subtotal
            });
            totalAmount += subtotal;
        }

        // 3. Khởi tạo Đơn Hàng
        let newOrder = new orderModel({
            user: req.userId,
            items: orderItems,
            totalAmount: totalAmount,
            status: "actived"
        });
        await newOrder.save();

        // 4. Dọn rỗng giỏ hàng sau khi chốt đơn
        cart.items = [];
        await cart.save();

        res.send({ message: "Checkout thành công", order: newOrder });

    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

router.get('/my-orders', checkLogin, async function (req, res, next) {
    try {
        let orders = await orderModel.find({ user: req.userId });
        res.send(orders);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

router.get('/', checkLogin, checkRole('ADMIN', 'MODERATOR'), async function (req, res, next) {
    try {
        let orders = await orderModel.find({}).populate('user', 'username email');
        res.send(orders);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

router.put('/:id/status', checkLogin, checkRole('ADMIN', 'MODERATOR'), async function (req, res, next) {
    try {
        let order = await orderModel.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status }, 
            { new: true }
        );
        if (!order) return res.status(404).send({ message: "Order not found" });
        res.send(order);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;
