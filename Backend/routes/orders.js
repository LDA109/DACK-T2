var express = require('express');
var router = express.Router();
let orderModel = require('../schemas/orders');
let cartModel = require('../schemas/cart');
let inventoryModel = require('../schemas/inventories');
let { checkLogin, checkRole } = require('../utils/authHandler');

router.post('/checkout', checkLogin, async function (req, res, next) {
    const mongoose = require('mongoose');
    let session = await mongoose.startSession();
    session.startTransaction();

    try {
        // 1. Lấy giỏ hàng của user
        let cart = await cartModel.findOne({ user: req.userId }).session(session);
        if (!cart || cart.items.length === 0) {
            throw new Error("Giỏ hàng đang trống");
        }

        // 2. Chuyển đổi sản phẩm, bắt giá trị thực & kiểm tra tồn kho
        let orderItems = [];
        let totalAmount = 0;
        
        let productModel = require('../schemas/products');
        
        for (let item of cart.items) {
            let inventory = await inventoryModel.findOne({ product: item.product }).session(session);
            
            // Chú ý: trong file inventories.js khai báo là 'stock', không phải 'quantity'
            if (!inventory || inventory.stock < item.quantity) {
                throw new Error("Sản phẩm không đủ tồn kho");
            }
            
            // Lấy giá và check xoá mềm
            let productRecord = await productModel.findById(item.product).session(session);
            if(!productRecord || productRecord.isDeleted) {
                throw new Error("Sản phẩm không tồn tại hoặc đã ngưng bán");
            }
            
            // Kế toán Kho: Trừ sản phẩm và Tăng số lượng đã bán an toàn 
            inventory.stock -= item.quantity;
            inventory.soldCount += item.quantity;
            await inventory.save({ session });
            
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
        await newOrder.save({ session });

        // 4. Dọn rỗng giỏ hàng sau khi chốt đơn
        cart.items = [];
        await cart.save({ session });

        // Hoàn tất luồng Giao dịch
        await session.commitTransaction();
        session.endSession();

        res.send({ message: "Checkout thành công", order: newOrder });

    } catch (err) {
        await session.abortTransaction();
        session.endSession();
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
