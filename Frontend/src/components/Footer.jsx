import { Link } from 'react-router-dom';
import { FiTwitter, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer style={{ background: '#000', color: '#fff', paddingTop: 80, paddingBottom: 40, marginTop: 'auto' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 24px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 60, marginBottom: 80 }}>
          {/* Brand */}
          <div style={{ gridColumn: '1 / -1' }} className="md:col-span-2 lg:col-span-1">
            <Link to="/" style={{ textDecoration: 'none', color: '#fff', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, marginBottom: 24 }}>
              <span style={{ width: 28, height: 28, background: '#fff', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, borderRadius: 2 }}>N</span>
              <span className="font-serif" style={{ fontSize: 24, fontWeight: 500, letterSpacing: '0.05em' }}>Nextgen</span>
            </Link>
            <p style={{ fontSize: 13, color: '#aaa', lineHeight: 1.8, marginBottom: 24, maxWidth: 300, fontWeight: 300 }}>
              Thời trang cho mọi phong cách. Sự giao thoa giữa nét cổ điển và hơi thở thời đại. Thiết kế tối giản, tinh xảo.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <a href="#" style={{ color: '#aaa', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#aaa'}><FiTwitter size={18} /></a>
              <a href="#" style={{ color: '#aaa', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#aaa'}><FiFacebook size={18} /></a>
              <a href="#" style={{ color: '#aaa', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#aaa'}><FiInstagram size={18} /></a>
              <a href="#" style={{ color: '#aaa', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#aaa'}><FiYoutube size={18} /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #222' }}>Company</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['About NEXTGEN', 'Sustainability', 'Materials', 'Press', 'Careers'].map(item => (
                <li key={item}>
                  <Link to="#" style={{ fontSize: 12, color: '#888', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#888'}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #222' }}>Customer Care</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Contact Us', 'Shipping Options', 'Returns & Exchanges', 'Size Guide', 'FAQ'].map(item => (
                <li key={item}>
                  <Link to="#" style={{ fontSize: 12, color: '#888', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#888'}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #222' }}>Legal</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Terms of Service', 'Privacy Policy', 'Cookie Preferences'].map(item => (
                <li key={item}>
                  <Link to="#" style={{ fontSize: 12, color: '#888', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = '#888'}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #222', paddingTop: 24, gap: 16 }}>
          <p style={{ fontSize: 11, color: '#666' }}>VIETNAM | VND (₫) <span style={{ marginLeft: 16 }}>© 2026 NEXTGEN</span></p>
          <div style={{ display: 'flex', gap: 12 }}>
            {['VISA', 'MASTERCARD', 'PAYPAL', 'APPLE PAY'].map(p => (
              <span key={p} style={{ fontSize: 10, border: '1px solid #333', padding: '4px 8px', color: '#888', borderRadius: 2 }}>{p}</span>
            ))}
          </div>
        </div>
        
      </div>
    </footer>
  );
}
