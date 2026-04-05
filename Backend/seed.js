/**
 * SEED SCRIPT - Chạy 1 lần để tạo dữ liệu mẫu
 * Lệnh: node seed.js
 */

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Kết nối DB
mongoose.connect('mongodb://localhost:27017/DACKT2').then(() => {
    console.log('✅ Kết nối MongoDB thành công');
    runSeed();
}).catch(err => {
    console.error('❌ Lỗi kết nối:', err.message);
    process.exit(1);
});

// --- Models ---
const roleModel = require('./schemas/roles');
const userModel = require('./schemas/users');
const categoryModel = require('./schemas/categories');
const productModel = require('./schemas/products');
const inventoryModel = require('./schemas/inventories');
const cartModel = require('./schemas/cart');

async function runSeed() {
    try {
        console.log('\n🧹 Xoá dữ liệu cũ...');
        await Promise.all([
            roleModel.deleteMany({}),
            userModel.deleteMany({}),
            categoryModel.deleteMany({}),
            productModel.deleteMany({}),
            inventoryModel.deleteMany({}),
            cartModel.deleteMany({})
        ]);
        console.log('   Đã xoá xong.');

        // =====================
        // 1. TẠO ROLES
        // =====================
        console.log('\n🎭 Tạo Roles...');
        const [adminRole, modRole, userRole] = await roleModel.insertMany([
            { name: 'ADMIN', description: 'Quản trị viên toàn quyền' },
            { name: 'MODERATOR', description: 'Quản lý sản phẩm và đơn hàng' },
            { name: 'USER', description: 'Khách hàng mua sắm' }
        ]);
        console.log('   ✅ ADMIN, MODERATOR, USER');

        // =====================
        // 2. TẠO TÀI KHOẢN ADMIN
        // =====================
        console.log('\n👤 Tạo tài khoản Admin...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('Admin@123456', salt);
        const adminUser = new userModel({
            username: 'admin',
            password: hashedPassword,
            email: 'admin@nextgen.vn',
            fullName: 'Nextgen Admin',
            role: adminRole._id,
            status: true
        });
        // Bỏ qua hook pre-save để mật khẩu không bị hash 2 lần
        await userModel.collection.insertOne(adminUser.toObject());
        console.log('   ✅ admin / Admin@123456');

        // =====================
        // 3. TẠO CATEGORIES (Cha-Con)
        // =====================
        console.log('\n📂 Tạo Categories...');

        // Danh mục cha
        const [catAo, catQuan, catPhuKien, catDongHo] = await categoryModel.insertMany([
            { name: 'Áo', slug: 'ao', description: 'Các loại áo thời trang', parent: null },
            { name: 'Quần', slug: 'quan', description: 'Các loại quần thời trang', parent: null },
            { name: 'Phụ Kiện', slug: 'phu-kien', description: 'Phụ kiện thời trang', parent: null },
            { name: 'Đồng Hồ', slug: 'dong-ho', description: 'Đồng hồ thời trang', parent: null }
        ]);

        // Danh mục con - Áo
        const [catBlazer, catSoMi, catAoKieu, catAoThun, catTankTop] = await categoryModel.insertMany([
            { name: 'Blazer', slug: 'blazer', parent: catAo._id },
            { name: 'Sơ Mi', slug: 'so-mi', parent: catAo._id },
            { name: 'Áo Kiểu', slug: 'ao-kieu', parent: catAo._id },
            { name: 'Áo Thun', slug: 'ao-thun', parent: catAo._id },
            { name: 'Tank Top', slug: 'tank-top', parent: catAo._id }
        ]);

        // Danh mục con - Quần
        const [catQuanSuong, catQuanJeans] = await categoryModel.insertMany([
            { name: 'Quần Suông', slug: 'quan-suong', parent: catQuan._id },
            { name: 'Quần Jeans', slug: 'quan-jeans', parent: catQuan._id }
        ]);

        // Danh mục con - Phụ Kiện
        const [catNon, catCaiAo, catNit, catTui] = await categoryModel.insertMany([
            { name: 'Nón', slug: 'non', parent: catPhuKien._id },
            { name: 'Cài Áo', slug: 'cai-ao', parent: catPhuKien._id },
            { name: 'Nịt', slug: 'nit', parent: catPhuKien._id },
            { name: 'Túi', slug: 'tui', parent: catPhuKien._id }
        ]);

        // Danh mục con - Đồng Hồ
        const [catDHNam, catDHNu] = await categoryModel.insertMany([
            { name: 'Đồng Hồ Nam', slug: 'dong-ho-nam', parent: catDongHo._id },
            { name: 'Đồng Hồ Nữ', slug: 'dong-ho-nu', parent: catDongHo._id }
        ]);

        console.log('   ✅ 4 Cha + 13 Con categories');

        // =====================
        // 4. TẠO SẢN PHẨM MẪU (Ảnh Unsplash - thời trang thật)
        // =====================
        console.log('\n👗 Tạo sản phẩm mẫu...');

        const sampleProducts = [
            // Blazer
            {
                title: 'Blazer Oversize Đen Cổ Điển',
                price: 850000,
                description: 'Blazer unisex form oversize cổ điển, phù hợp đi làm và dạo phố.',
                category: catBlazer._id,
                images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dea35?w=600'],
                sku: 'BLZ-001'
            },
            {
                title: 'Blazer Kẻ Sọc Trắng Xanh',
                price: 990000,
                description: 'Blazer kẻ sọc tinh tế, chất vải cao cấp, phong cách công sở.',
                category: catBlazer._id,
                images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600'],
                sku: 'BLZ-002'
            },
            // Sơ Mi
            {
                title: 'Sơ Mi Trắng Oxford Cổ Điển',
                price: 420000,
                description: 'Sơ mi trắng Oxford dáng đứng, form regular fit, dễ phối đồ.',
                category: catSoMi._id,
                images: ['https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600'],
                sku: 'SM-001'
            },
            {
                title: 'Sơ Mi Linen Tay Ngắn Thổ Cẩm',
                price: 380000,
                description: 'Sơ mi linen thoáng mát, họa tiết thổ cẩm độc đáo.',
                category: catSoMi._id,
                images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600'],
                sku: 'SM-002'
            },
            // Áo Thun
            {
                title: 'Áo Thun Cotton Trơn Đen',
                price: 220000,
                description: 'Áo thun cotton 100% thoáng mát, form regular, màu đen cơ bản.',
                category: catAoThun._id,
                images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600'],
                sku: 'AT-001'
            },
            {
                title: 'Áo Thun Polo Cổ Bẻ Nam',
                price: 320000,
                description: 'Polo shirt cotton pique classic, logo thêu tinh tế.',
                category: catAoThun._id,
                images: ['https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600'],
                sku: 'AT-002'
            },
            // Quần Jeans
            {
                title: 'Quần Jeans Slim Fit Wash Nhạt',
                price: 590000,
                description: 'Quần jeans dáng slim fit, màu wash nhạt thời trang.',
                category: catQuanJeans._id,
                images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600'],
                sku: 'QJ-001'
            },
            {
                title: 'Quần Jeans Ống Rộng Y2K',
                price: 650000,
                description: 'Quần jeans ống rộng phong cách Y2K đang trending.',
                category: catQuanJeans._id,
                images: ['https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600'],
                sku: 'QJ-002'
            },
            // Quần Suông
            {
                title: 'Quần Suông Linen Trắng Dáng Dài',
                price: 480000,
                description: 'Quần suông linen trắng, dáng dài thanh lịch, thoáng mát.',
                category: catQuanSuong._id,
                images: ['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600'],
                sku: 'QS-001'
            },
            // Túi
            {
                title: 'Túi Tote Canvas Đen Minimalist',
                price: 350000,
                description: 'Túi tote canvas đen đơn giản, đựng được nhiều đồ, phù hợp đi học và đi làm.',
                category: catTui._id,
                images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'],
                sku: 'TUI-001'
            },
            // Đồng Hồ Nam
            {
                title: 'Đồng Hồ Nam Dây Da Đen Cổ Điển',
                price: 1850000,
                description: 'Đồng hồ quartz dây da đen, mặt đồng hồ vàng gold, phong cách vintage.',
                category: catDHNam._id,
                images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600'],
                sku: 'DHN-001'
            },
            // Đồng Hồ Nữ
            {
                title: 'Đồng Hồ Nữ Mặt Tròn Dây Lưới Bạc',
                price: 1650000,
                description: 'Đồng hồ nữ sang trọng dây lưới inox, mặt tròn tinh tế.',
                category: catDHNu._id,
                images: ['https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600'],
                sku: 'DHNU-001'
            }
        ];

        // Slugify thủ công
        const slugify = require('slugify');
        const productsToInsert = [];
        for (let p of sampleProducts) {
            productsToInsert.push({
                ...p,
                slug: slugify(p.title, { locale: 'vi', lower: true, strict: true }),
                isDeleted: false
            });
        }

        const createdProducts = await productModel.insertMany(productsToInsert);

        // Tạo Inventory cho mỗi sản phẩm
        const inventories = createdProducts.map(p => ({
            product: p._id,
            quantity: Math.floor(Math.random() * 50) + 10 // 10-59 cái
        }));
        await inventoryModel.insertMany(inventories);

        console.log(`   ✅ ${createdProducts.length} sản phẩm + inventory`);

        // =====================
        // 5. DONE!
        // =====================
        console.log('\n🎉 SEED HOÀN TẤT!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔑 Tài khoản Admin:  admin / Admin@123456');
        console.log('🔗 API BASE URL:     http://localhost:3000/api/v1');
        console.log('🌲 Category Tree:    GET /api/v1/categories/tree');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        process.exit(0);

    } catch (err) {
        console.error('\n❌ Lỗi trong quá trình seed:', err.message);
        console.error(err);
        process.exit(1);
    }
}
