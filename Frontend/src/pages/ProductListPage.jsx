import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../api';
import ProductCard from '../components/ProductCard';
import { FiFilter, FiChevronDown } from 'react-icons/fi';
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from '../data/fallback';

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catParam = searchParams.get('category');
  const titleParam = searchParams.get('title');
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('');

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    
    // Tạo filter
    const params = { limit: 40 };
    if (catParam && catParam !== 'all') params.category = catParam;
    if (titleParam) params.title = titleParam;
    if (sort) params.sort = sort;

    Promise.all([
       productAPI.getAll(params).catch(() => ({ data: [] })),
       categoryAPI.getAll().catch(() => ({ data: [] }))
    ]).then(([resProd, resCat]) => {
       // Xử lý product fallback
       if (resProd.data?.length > 0) {
         setProducts(resProd.data);
       } else {
         let fallback = FALLBACK_PRODUCTS;
         if (titleParam) {
           fallback = fallback.filter(p => p.title.toLowerCase().includes(titleParam.toLowerCase()));
         }
         if (catParam && catParam !== 'all') {
           fallback = fallback.filter(p => {
             const cId = typeof p.category === 'object' ? p.category._id : p.category;
             return cId === catParam;
           });
         }
         // Sort fallback local
         if (sort === 'price_asc') fallback.sort((a,b) => a.price - b.price);
         if (sort === 'price_desc') fallback.sort((a,b) => b.price - a.price);
         if (sort === 'name') fallback.sort((a,b) => a.title.localeCompare(b.title));
         setProducts([...fallback]); // CLONE để react force update
       }

       // Xử lý category fallback
       let flatCats = [];
       if (resCat.data?.length > 0) {
         flatCats = resCat.data.flatMap(c => [c, ...(c.children || [])]);
       } else {
         flatCats = FALLBACK_CATEGORIES.flatMap(c => [c, ...(c.children || [])]);
       }
       setCategories(flatCats);
       
       setLoading(false);
    });
  }, [catParam, sort, titleParam]);

  return (
    <div className="animate-fadeIn" style={{ maxWidth: 1440, margin: '0 auto', padding: '40px 24px', minHeight: '100vh' }}>
      
      {/* ===== HEADER ===== */}
      <div style={{ textAlign: 'center', marginBottom: 60, paddingBottom: 40, borderBottom: '1px solid #000' }}>
        <h1 className="font-serif" style={{ fontSize: 48, fontWeight: 400, color: '#000', marginBottom: 12 }}>
          {titleParam ? `Search: "${titleParam}"` : 'Collection'}
        </h1>
        <p style={{ fontSize: 13, color: '#888', letterSpacing: '0.05em' }}>
          {products.length} Items {catParam && catParam !== 'all' && `• Category Filtered`}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 40 }}>
        
        {/* ===== SIDEBAR FILTER ===== */}
        <div style={{ width: 220, flexShrink: 0, display: 'none' }} className="lg:block">
          <div style={{ position: 'sticky', top: 100 }}>
            <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24, borderBottom: '1px solid #eee', paddingBottom: 12 }}>
              Categories
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <button
                onClick={() => setSearchParams({ category: 'all' })}
                style={{
                  textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 13, color: !catParam || catParam === 'all' ? '#000' : '#888',
                  fontWeight: !catParam || catParam === 'all' ? 600 : 400,
                  transition: 'color 0.2s'
                }}
              >
                All Pieces
              </button>
              {categories.map(c => (
                <button
                  key={c._id}
                  onClick={() => setSearchParams({ category: c._id })}
                  style={{
                    textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: 13, color: catParam === c._id ? '#000' : '#888',
                    fontWeight: catParam === c._id ? 600 : 400,
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#000'}
                  onMouseLeave={e => { if (catParam !== c._id) e.currentTarget.style.color = '#888' }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ===== MAIN GRID ===== */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
             <button className="lg:hidden" style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, textTransform: 'uppercase' }}>
               <FiFilter /> Filter
             </button>
             
             {/* Sort Select */}
             <div style={{ marginLeft: 'auto', position: 'relative' }}>
               <select 
                 value={sort} 
                 onChange={e => setSort(e.target.value)}
                 style={{ 
                   appearance: 'none', outline: 'none', border: 'none', background: 'transparent',
                   fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em',
                   cursor: 'pointer', paddingRight: 20
                 }}
               >
                 <option value="">Sort: Recommended</option>
                 <option value="price_asc">Price: Low to High</option>
                 <option value="price_desc">Price: High to Low</option>
                 <option value="name">Name: A to Z</option>
               </select>
               <FiChevronDown size={14} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
             </div>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '40px 16px' }}>
              {[...Array(8)].map((_, i) => (
                <div key={i}>
                   <div className="skeleton" style={{ width: '100%', aspectRatio: '3/4', marginBottom: 16 }} />
                   <div className="skeleton" style={{ width: '80%', height: 16, marginBottom: 8 }} />
                   <div className="skeleton" style={{ width: '40%', height: 16 }} />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '100px 0', color: '#888' }}>
               <p style={{ fontSize: 14 }}>Không có sản phẩm nào phù hợp.</p>
               <button 
                 onClick={() => setSearchParams({ category: 'all' })}
                 style={{ marginTop: 16, background: 'none', border: 'none', borderBottom: '1px solid #000', color: '#000', fontSize: 12, textTransform: 'uppercase', fontWeight: 600, cursor: 'pointer', paddingBottom: 2 }}
               >
                 Clear Filters
               </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '40px 24px' }}>
              {products.map(p => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
