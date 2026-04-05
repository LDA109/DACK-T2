var express = require('express');
var router = express.Router();
let categoryModel = require('../schemas/categories');
let { checkLogin, checkRole } = require('../utils/authHandler');

// Lấy toàn bộ danh mục dạng cây (cha kèm mảng con) - dành cho Navbar Frontend
router.get('/tree', async function (req, res, next) {
    try {
        // Lấy các danh mục cha (không có parent)
        let parents = await categoryModel.find({ parent: null, isDeleted: false });
        // Với mỗi cha, lấy các con tương ứng
        let tree = await Promise.all(parents.map(async (p) => {
            let children = await categoryModel.find({ parent: p._id, isDeleted: false });
            return {
                _id: p._id,
                name: p.name,
                slug: p.slug,
                children: children
            };
        }));
        res.send(tree);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// Lấy tất cả danh mục phẳng (flat list)
router.get('/', async function (req, res, next) {
    try {
        let categories = await categoryModel.find({ isDeleted: false });
        res.send(categories);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// Tạo danh mục mới (Admin/Mod)
router.post('/', checkLogin, checkRole('ADMIN', 'MODERATOR'), async function (req, res, next) {
    try {
        let newItem = new categoryModel({
            name: req.body.name,
            slug: req.body.slug || req.body.name.toLowerCase().replace(/\s+/g, '-'),
            description: req.body.description,
            parent: req.body.parent || null
        });
        await newItem.save();
        res.send(newItem);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// Sửa danh mục (Admin/Mod)
router.put('/:id', checkLogin, checkRole('ADMIN', 'MODERATOR'), async function (req, res, next) {
    try {
        let updatedItem = await categoryModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedItem) return res.status(404).send({ message: "id not found" });
        res.send(updatedItem);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// Xoá mềm danh mục (Admin/Mod)
router.delete('/:id', checkLogin, checkRole('ADMIN', 'MODERATOR'), async function (req, res, next) {
    try {
        let updatedItem = await categoryModel.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        if (!updatedItem) return res.status(404).send({ message: "id not found" });
        res.send(updatedItem);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;
