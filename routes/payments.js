var express = require('express');
var router = express.Router();
let orderModel = require('../schemas/orders');
let paymentModel = require('../schemas/payments');
let inventoryModel = require('../schemas/inventories');
let { checkLogin } = require('../utils/authHandler');

router.post('/pay/:orderId', checkLogin, async function (req, res, next) {
    try {
        let order = await orderModel.findOne({ _id: req.params.orderId, user: req.userId });
        if (!order || order.status !== "actived") {
            return res.status(400).send({ message: "Không tìm thấy đơn hàng hoặc đơn đã thanh toán" });
        }

        // Fake payment success. Deduct inventory.
        for (let item of order.items) {
           await inventoryModel.findOneAndUpdate(
               { product: item.product },
               { $inc: { quantity: -item.quantity } }
           );
        }

        // Update Order
        order.status = "paid";
        await order.save();

        // Create Payment record
        let newPayment = new paymentModel({
            user: req.userId,
            reservation: order._id, // the schema used 'reservation' name, keeping it compatible
            amount: order.totalAmount, // Fixed from totalPayment
            method: "cod", // Fixed to match enum
            status: "paid", // Fixed to match enum
            paidAt: new Date()
        });
        await newPayment.save();

        res.send({ message: "Thanh toán thành công!", payment: newPayment });

    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;
