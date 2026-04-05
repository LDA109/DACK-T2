var express = require('express');
var router = express.Router();
let { checkLogin, checkRole } = require('../utils/authHandler.js')
let cartModel = require('../schemas/cart')

router.get('/', checkLogin, async function (req, res, next) {
    let userId = req.userId;
    let productModel = require('../schemas/products');
    let currentCart = await cartModel.findOne({
        user: userId
    }).populate('items.product');

    if (!currentCart) return res.send([]);

    // Tự động lọc bỏ các sản phẩm đã bị xóa mềm (isDeleted: true)
    let validItems = currentCart.items.filter(item => item.product && !item.product.isDeleted);
    
    if (validItems.length !== currentCart.items.length) {
        currentCart.items = validItems;
        await currentCart.save();
    }

    res.send(currentCart.items);
})

router.post('/add-items', checkLogin, async function (req, res, next) {
    let userId = req.userId;
    let { product, quantity } = req.body;

    // Bảo mật: Chặn số lượng không hợp lệ (âm hoặc không phải số)
    if (!quantity || quantity <= 0) {
        return res.status(400).send({ message: "Số lượng phải lớn hơn 0" });
    }

    let inventoryModel = require('../schemas/inventories');
    let inventory = await inventoryModel.findOne({ product: product });
    
    // Nghiệp vụ: Kiểm tra tồn kho trước khi cho vào giỏ
    if (!inventory || inventory.stock < quantity) {
        return res.status(400).send({ message: "Sản phẩm không đủ tồn kho để thêm vào giỏ" });
    }

    let currentCart = await cartModel.findOne({
        user: userId
    });

    let index = currentCart.items.findIndex(
        function (e) {
            return e.product == product;
        }
    )

    if (index < 0) {
        currentCart.items.push({
            product: product,
            quantity: quantity
        });
    } else {
        // Kiểm tra tổng số lượng sau khi cộng thêm
        if (inventory.stock < (currentCart.items[index].quantity + quantity)) {
            return res.status(400).send({ message: "Tổng số lượng trong giỏ vượt quá tồn kho" });
        }
        currentCart.items[index].quantity += quantity;
    }

    await currentCart.save();
    res.send(currentCart);
})

router.post('/decrease-items', checkLogin, async function (req, res, next) {
    let userId = req.userId;
    let { product, quantity } = req.body;

    // Bảo mật: Chặn số lượng không hợp lệ
    if (!quantity || quantity <= 0) {
        return res.status(400).send({ message: "Số lượng phải lớn hơn 0" });
    }

    let currentCart = await cartModel.findOne({
        user: userId
    });

    let index = currentCart.items.findIndex(
        function (e) {
            return e.product == product;
        }
    )

    if (index >= 0) {
        if (currentCart.items[index].quantity > quantity) {
            currentCart.items[index].quantity -= quantity;
        } else {
            // Nếu giảm bằng hoặc nhiều hơn số hiện có => Xóa khỏi giỏ
            currentCart.items.splice(index, 1);
        }
        await currentCart.save();
    }

    res.send(currentCart);
})

module.exports = router;