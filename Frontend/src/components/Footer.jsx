import { Link } from 'react-router-dom';
import { FiTwitter, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-xs font-black">N</span>
              Nextgen
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Thời trang cho mọi phong cách. Từ nam đến nữ, từ áo đến phụ kiện.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="text-gray-400 hover:text-black"><FiTwitter size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-black"><FiFacebook size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-black"><FiInstagram size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-black"><FiYoutube size={18} /></a>
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide">COMPANY</p>
            <ul className="space-y-2">
              {['About', 'Features', 'Works', 'Career'].map(item => (
                <li key={item}>
                  <Link to="#" className="text-sm text-gray-500 hover:text-black">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide">HELP</p>
            <ul className="space-y-2">
              {['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'].map(item => (
                <li key={item}>
                  <Link to="#" className="text-sm text-gray-500 hover:text-black">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide">FAQ</p>
            <ul className="space-y-2">
              {['Account', 'Manage Deliveries', 'Orders', 'Payments'].map(item => (
                <li key={item}>
                  <Link to="#" className="text-sm text-gray-500 hover:text-black">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="font-semibold text-sm mb-4 uppercase tracking-wide">RESOURCES</p>
            <ul className="space-y-2">
              {['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'].map(item => (
                <li key={item}>
                  <Link to="#" className="text-sm text-gray-500 hover:text-black">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">Nextgen © 2025, All Rights Reserved</p>
          <div className="flex items-center gap-2">
            {['VISA', 'MC', 'PayPal', 'Apple'].map(p => (
              <span key={p} className="text-xs px-2 py-1 border border-gray-200 rounded text-gray-500">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
