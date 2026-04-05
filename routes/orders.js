var express = require('express');
var router = express.Router();
let orderModel = require('../schemas/orders');
let cartModel = require('../schemas/cart');
let inventoryModel = require('../schemas/inventories');
let { checkLogin, checkRole } = require('../utils/authHandler');

router.post('/checkout', checkLogin, async function (req, res, next) {
    try {
        // 1. Get user cart
        let cart = await cartModel.findOne({ user: req.userId });
        if (!cart || cart.items.length === 0) {
            return res.status(400).send({ message: "Giỏ hàng trống" });
        }

        // 2. Map items and check inventory (simplified)
        let orderItems = [];
        let totalAmount = 0;
        
        let productModel = require('../schemas/products');
        
        for (let item of cart.items) {
            let inventory = await inventoryModel.findOne({ product: item.product });
            if (!inventory || inventory.quantity < item.quantity) {
                return res.status(400).send({ message: `Sản phẩm này không đủ tồn kho` });
            }
            
            // Get real price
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

        // 3. Create Orders
        let newOrder = new orderModel({
            user: req.userId,
            items: orderItems,
            totalAmount: totalAmount,
            status: "actived"
        });
        await newOrder.save();

        // 4. Clean cart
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
