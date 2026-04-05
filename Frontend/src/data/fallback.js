// Dữ liệu tĩnh dùng làm fallback khi Backend chưa sẵn sàng
export const FALLBACK_CATEGORIES = [
  {
    _id: 'cat-ao',
    name: 'Áo',
    slug: 'ao',
    children: [
      { _id: 'c1', name: 'Blazer', slug: 'blazer' },
      { _id: 'c2', name: 'Sơ Mi', slug: 'so-mi' },
      { _id: 'c3', name: 'Áo Kiểu', slug: 'ao-kieu' },
      { _id: 'c4', name: 'Áo Thun', slug: 'ao-thun' },
      { _id: 'c5', name: 'Tank Top', slug: 'tank-top' },
    ]
  },
  {
    _id: 'cat-quan',
    name: 'Quần',
    slug: 'quan',
    children: [
      { _id: 'c6', name: 'Quần Suông', slug: 'quan-suong' },
      { _id: 'c7', name: 'Quần Jeans', slug: 'quan-jeans' },
    ]
  },
  {
    _id: 'cat-phukien',
    name: 'Phụ Kiện',
    slug: 'phu-kien',
    children: [
      { _id: 'c8', name: 'Nón', slug: 'non' },
      { _id: 'c9', name: 'Cài Áo', slug: 'cai-ao' },
      { _id: 'c10', name: 'Nịt', slug: 'nit' },
      { _id: 'c11', name: 'Túi', slug: 'tui' },
    ]
  },
  {
    _id: 'cat-dongho',
    name: 'Đồng Hồ',
    slug: 'dong-ho',
    children: [
      { _id: 'c12', name: 'Đồng Hồ Nam', slug: 'dong-ho-nam' },
      { _id: 'c13', name: 'Đồng Hồ Nữ', slug: 'dong-ho-nu' },
    ]
  },
];

export const FALLBACK_PRODUCTS = [
  {
    _id: 'p1',
    title: 'Blazer Oversize Đen Cổ Điển',
    price: 850000,
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dea35?w=600&auto=format&fit=crop'],
    category: { _id: 'c1', name: 'Blazer' }
  },
  {
    _id: 'p2',
    title: 'Sơ Mi Trắng Oxford',
    price: 420000,
    images: ['https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&auto=format&fit=crop'],
    category: { _id: 'c2', name: 'Sơ Mi' }
  },
  {
    _id: 'p3',
    title: 'Áo Thun Cotton Trơn Đen',
    price: 220000,
    images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&auto=format&fit=crop'],
    category: { _id: 'c4', name: 'Áo Thun' }
  },
  {
    _id: 'p4',
    title: 'Quần Jeans Slim Fit Wash Nhạt',
    price: 590000,
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop'],
    category: { _id: 'c7', name: 'Quần Jeans' }
  },
  {
    _id: 'p5',
    title: 'Áo Polo Cổ Bẻ Nam',
    price: 320000,
    images: ['https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&auto=format&fit=crop'],
    category: { _id: 'c4', name: 'Áo Thun' }
  },
  {
    _id: 'p6',
    title: 'Quần Jeans Ống Rộng Y2K',
    price: 650000,
    images: ['https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&auto=format&fit=crop'],
    category: { _id: 'c7', name: 'Quần Jeans' }
  },
  {
    _id: 'p7',
    title: 'Túi Tote Canvas Đen',
    price: 350000,
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop'],
    category: { _id: 'c11', name: 'Túi' }
  },
  {
    _id: 'p8',
    title: 'Đồng Hồ Nam Dây Da Đen',
    price: 1850000,
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop'],
    category: { _id: 'c12', name: 'Đồng Hồ Nam' }
  },
];

export const CATEGORY_IMAGES = {
  'áo': 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format&fit=crop&q=80',
  'quần': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80',
  'phụ kiện': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
  'đồng hồ': 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop&q=80',
};
