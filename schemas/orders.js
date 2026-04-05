let mongoose = require('mongoose');

let ItemOfOrder = mongoose.Schema({
    product: {
        type: mongoose.Types.ObjectId,
        ref: 'product',
    },
    quantity: {
        type: Number,
        min: 1,
        default: 1
    },
    price: {
        type: Number,
        min: 1
    },
    subtotal: {
        type: Number,
        min: 1
    }
}, {
    _id: false
})
let orderSchema = mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: 'user',
        require: true
    },
    items: {
        type: [ItemOfOrder],
        default: []
    },
    totalAmount: {
        type: Number,
        min: 0
    },
    status: {
        type: String,
        enum: ["actived", "expired", "cancelled", "paid"],
        default: "actived"
    },
    ExpiredAt: {
        type: Date
    }
}, {
    timestamps: true
})
module.exports = new mongoose.model('order',orderSchema)