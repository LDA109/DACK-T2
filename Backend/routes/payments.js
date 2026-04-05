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

        // Giả lập thanh toán thành công. Sau đó giảm số lượng tồn kho.
        for (let item of order.items) {
           await inventoryModel.findOneAndUpdate(
               { product: item.product },
               { $inc: { quantity: -item.quantity } }
           );
        }

        // Cập nhật trạng thái Đơn Hàng
        order.status = "paid";
        await order.save();

        // Lưu thông tin Giao Dịch (Payment record)
        let newPayment = new paymentModel({
            user: req.userId,
            reservation: order._id, // schema cũ giữ nguyên chữ 'reservation' thay vì 'order'
            amount: order.totalAmount, // Đã fix đúng format là 'amount'
            method: "cod", // Khớp với Enum Tiền Mặt
            status: "paid", // Khớp với Enum Đã Thanh Toán
            paidAt: new Date()
        });
        await newPayment.save();

        res.send({ message: "Thanh toán thành công!", payment: newPayment });

    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;
