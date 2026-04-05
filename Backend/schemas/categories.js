let mongoose = require("mongoose");

let categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Tên danh mục là bắt buộc"],
            unique: true,
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
        },
        description: {
            type: String,
            default: "",
        },
        // Danh mục cha. Null = là danh mục gốc (cha)
        parent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "category",
            default: null,
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("category", categorySchema);
