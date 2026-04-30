import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams, Navigate } from 'react-router-dom';
import {
  ShoppingCart, Bell, Heart, Search, ChevronLeft, ChevronRight,
  ChevronDown, X, User, LogOut, Package, MapPin, Minus, Plus,
  Trash2, CreditCard, Users, Star
} from 'lucide-react';

/* =============================================
   CONTEXT — Auth & Cart
============================================= */
const AuthContext = createContext();
const CartContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bp_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('bp_token') || null);

  const login = (userData, tkn) => {
    setUser(userData);
    setToken(tkn);
    localStorage.setItem('bp_user', JSON.stringify(userData));
    localStorage.setItem('bp_token', tkn);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('bp_user');
    localStorage.removeItem('bp_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('bp_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('bp_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [notifications, setNotifications] = useState([]);

  useEffect(() => { localStorage.setItem('bp_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('bp_wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const addToCart = (product, size) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id && i.size === size);
      if (exists) return prev.map(i => i.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, size, qty: 1 }];
    });
    setNotifications(prev => [...prev, { id: Date.now(), text: `${product.name} added to cart`, time: new Date() }]);
  };

  const removeFromCart = (productId, size) => {
    setCart(prev => prev.filter(i => !(i.id === productId && i.size === size)));
  };

  const updateQty = (productId, size, delta) => {
    setCart(prev => prev.map(i => {
      if (i.id === productId && i.size === size) {
        const newQty = i.qty + delta;
        return newQty > 0 ? { ...i, qty: newQty } : i;
      }
      return i;
    }));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.filter(i => i.id !== product.id);
      return [...prev, product];
    });
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, setCart, wishlist, notifications, addToCart, removeFromCart, updateQty, toggleWishlist, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

/* =============================================
   DATA — Products, Brands, Blogs
============================================= */
const COLORS = {
  palladian: '#EEE9DF',
  oatmeal: '#C9C1B1',
  blueFantastic: '#2C3B4D',
  burningFlame: '#FFB162',
  truffleTrouble: '#A35139',
  abyssal: '#1B2632',
};

const BRANDS = [
  {
    name: 'NIKE', logo: 'https://hoopsdevteam.com/assets/category/main/thumbnail/category_655c79c898dec.webp',
    categories: [
      {
        name: 'LEBRON JAMES',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_65a10862af735.webp',
        desc: "LeBron James isn't just a basketball player—he's a global icon, a four-time NBA champion, and the league's all-time leading scorer. Known as \"King James,\" he's dominated the game for over two decades with unmatched versatility, leadership, and clutch performances.",
        products: [
          { id: 'n1', name: 'NIKE LEBRON 23 EP "MOTOR KING"', price: 3169000, img: 'https://hoopsdevteam.com/assets/products/product_69e049b25d53b.jpg', discount: 10, tag: 'New', sizes: [7,8,8.5,9,9.5,10,10.5,11,12,13] },
          { id: 'n2', name: 'NIKE LEBRON 23 ELITE EP "FOR THE RECORD"', price: 3389000, img: 'https://hoopsdevteam.com/assets/products/product_69d8c515ca4a1.jpg', discount: 10, tag: 'New', sizes: [8,8.5,9,10,11,12] },
          { id: 'n3', name: 'NIKE LEBRON 23 FK EP "SHOE BAG"', price: 3169000, img: 'https://hoopsdevteam.com/assets/products/product_69d8c530504f2.jpg', discount: 0, tag: 'New', sizes: [7,8,9,10,11,13] },
        ]
      },
      {
        name: 'KEVIN DURANT',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_69e83b4251cec.jpg',
        desc: "Kevin Durant is a legendary American professional basketball player known for his elite scoring ability, versatility, and clutch performances. A two-time NBA champion and MVP.",
        products: [
          { id: 'n4', name: 'NIKE KD 6 ALL STAR "ILLUSION"', price: 2899000, img: 'https://hoopsdevteam.com/assets/products/product_6985b12f0de8e.webp', discount: 15, tag: 'Sale', sizes: [8,9,9.5,10,11,12] },
          { id: 'n5', name: 'NIKE ZOOM KD IV "TEXAS LONGHORNS"', price: 2599000, img: 'https://hoopsdevteam.com/assets/products/product_6930e71c346e2.webp', discount: 0, tag: '', sizes: [7,8,9,10,11] },
          { id: 'n6', name: 'NIKE KD 18 "B.A.D"', price: 2199000, img: 'https://hoopsdevteam.com/assets/products/product_68e3509f61300.webp', discount: 10, tag: 'New', sizes: [8,8.5,9,10,10.5,11,12,13] },
        ]
      }
    ]
  },
  {
    name: 'AIR JORDAN', logo: 'https://hoopsdevteam.com/assets/category/main/thumbnail/category_655c79e2318c0.webp',
    categories: [
      {
        name: 'LUKA DONCIC',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_69e840df5f611.jpg',
        desc: "Luka Dončić is redefining the NBA with his elite playmaking, clutch scoring, and basketball IQ beyond his years. A multiple-time All-Star and All-NBA selection.",
        products: [
          { id: 'j1', name: 'NIKE JORDAN LUKA .77 PF', price: 1899000, img: 'https://hoopsdevteam.com/assets/products/product_69003723a4da2.webp', discount: 0, tag: 'New', sizes: [7,8,9,10,11,12] },
          { id: 'j2', name: 'NIKE JORDAN LUKA 5 PF "LIFESTYLE"', price: 2199000, img: 'https://hoopsdevteam.com/assets/products/product_69e97c57584ec.jpg', discount: 10, tag: 'New', sizes: [8,8.5,9,9.5,10,11] },
          { id: 'j3', name: 'NIKE JORDAN LUKA 77 "LOVE LETTER" PF', price: 1799000, img: 'https://hoopsdevteam.com/assets/products/product_696613d07d24f.webp', discount: 15, tag: 'Sale', sizes: [7,8,9,10,11,12,13] },
        ]
      },
      {
        name: 'RETRO',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_65af670155e96.webp',
        desc: "Nike Retro Basketball shoes bring legendary designs back to life. From the Air Jordan series to timeless silhouettes, each pair captures the spirit of the game's golden era.",
        products: [
          { id: 'j4', name: 'WOMEN\'S AIR JORDAN 4 RETRO TEX "PEARL PINK"', price: 2799000, img: 'https://hoopsdevteam.com/assets/products/product_69e97e08eb605.jpg', discount: 0, tag: 'New', sizes: [5,6,7,8,9] },
          { id: 'j5', name: 'NIKE AIR JORDAN 11 RETRO LOW "UNIVERSITY BLUE"', price: 3199000, img: 'https://hoopsdevteam.com/assets/products/product_69e04a6cef299.jpg', discount: 10, tag: '', sizes: [7,8,9,10,11,12] },
          { id: 'j6', name: 'AIR JORDAN 3 RETRO OG "SAIL AND JADE AURA"', price: 2899000, img: 'https://hoopsdevteam.com/assets/products/product_69c20fec1ae5e.webp', discount: 0, tag: 'New', sizes: [8,9,10,11,12,13] },
        ]
      }
    ]
  },
  {
    name: 'ADIDAS', logo: 'https://hoopsdevteam.com/assets/category/main/thumbnail/category_662f2d7298cc7.webp',
    categories: [
      {
        name: 'DAMIAN LILLARD',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_65a108aa35de4.webp',
        desc: "Damian Lillard is one of the most clutch performers in NBA history. Known for his deep-range shooting, fearless leadership, and ice-cold buzzer beaters.",
        products: [
          { id: 'a1', name: 'ADIDAS DAME 9 "EGG NOG"', price: 1899000, img: 'https://hoopsdevteam.com/assets/products/product_68cb8a143bb29.webp', discount: 10, tag: 'Sale', sizes: [7,8,9,10,11,12] },
          { id: 'a2', name: 'ADIDAS DAME X BUTTER', price: 2199000, img: 'https://hoopsdevteam.com/assets/products/product_692029fb78c25.webp', discount: 0, tag: 'New', sizes: [8,9,10,11,12] },
          { id: 'a3', name: 'ADIDAS DAME X "CORE BLACK"', price: 2199000, img: 'https://hoopsdevteam.com/assets/products/product_69202bd283212.webp', discount: 15, tag: '', sizes: [7,8,8.5,9,10,11,12,13] },
        ]
      },
      {
        name: 'DONOVAN MITCHELL',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_65a108e7e4f1a.webp',
        desc: "Donovan Mitchell is one of the NBA's most electrifying shooting guards, currently leading the charge for the Cleveland Cavaliers.",
        products: [
          { id: 'a4', name: 'ADIDAS D.O.N. ISSUE 7 "CLOUD WHITE"', price: 1799000, img: 'https://hoopsdevteam.com/assets/products/product_6951fa460e862.webp', discount: 0, tag: 'New', sizes: [7,8,9,10,11,12] },
          { id: 'a5', name: 'ADIDAS D.O.N ISSUE 7 "AURORA"', price: 1799000, img: 'https://hoopsdevteam.com/assets/products/product_6920274ea1e32.webp', discount: 10, tag: 'New', sizes: [8,9,10,11,12] },
          { id: 'a6', name: 'ADIDAS D.O.N ISSUE 7 "CORE BLACK"', price: 1799000, img: 'https://hoopsdevteam.com/assets/products/product_69202833bc1bd.webp', discount: 0, tag: '', sizes: [7,8,9,10,11,12,13] },
        ]
      }
    ]
  },
  {
    name: 'PUMA', logo: 'https://hoopsdevteam.com/assets/category/main/thumbnail/category_655c7a0d2ae1d.webp',
    categories: [
      {
        name: 'LAMELO BALL',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_65a1096dbc5b1.webp',
        desc: "LaMelo Ball, the dynamic point guard for the Charlotte Hornets, is redefining creativity in the NBA. Known for his flashy passes, deep-range shooting, and fearless style of play.",
        products: [
          { id: 'p1', name: 'PUMA LA FRANCE OAK TREE', price: 2399000, img: 'https://hoopsdevteam.com/assets/products/product_69427bedd23ff.webp', discount: 0, tag: 'New', sizes: [7,8,9,10,11,12] },
          { id: 'p2', name: 'PUMA LA FRANCE RNR LIGHT GREY', price: 2199000, img: 'https://hoopsdevteam.com/assets/products/product_69427b529b657.webp', discount: 10, tag: '', sizes: [8,9,10,11,12] },
          { id: 'p3', name: 'PUMA x RICK AND MORTY MB.05', price: 2599000, img: 'https://hoopsdevteam.com/assets/products/product_68f85beb2c965.webp', discount: 15, tag: 'New', sizes: [7,8,9,10,11,12,13] },
        ]
      },
      {
        name: 'LIFESTYLE',
        header: 'https://hoopsdevteam.com/assets/category/sub/header/sub_category_65a1096dbc5b1.webp',
        desc: "Explore PUMA's lifestyle basketball collection — where court culture meets street fashion. Bold designs, premium materials, and the swagger of the game's brightest stars.",
        products: [
          { id: 'p4', name: 'PUMA MB.04 "TOXIC"', price: 2099000, img: 'https://hoopsdevteam.com/assets/products/product_69427bedd23ff.webp', discount: 0, tag: 'New', sizes: [7,8,9,10,11] },
          { id: 'p5', name: 'PUMA MB.03 "BLUE HIVE"', price: 1999000, img: 'https://hoopsdevteam.com/assets/products/product_69427b529b657.webp', discount: 10, tag: 'Sale', sizes: [8,9,10,11,12] },
          { id: 'p6', name: 'PUMA MB.02 "HONEYCOMB"', price: 1899000, img: 'https://hoopsdevteam.com/assets/products/product_68f85beb2c965.webp', discount: 0, tag: '', sizes: [7,8,9,10,11,12,13] },
        ]
      }
    ]
  }
];

const BANNERS = [
  'https://javabasketballasia.com/asset/banner/banner_69f2c0a746c4e.png',
  'https://javabasketballasia.com/asset/banner/banner_69dc914eea149.jpg',
  'https://javabasketballasia.com/asset/banner/banner_69e58b6525a98.jpg',
  'https://javabasketballasia.com/asset/banner/banner_69d46c38450d0.jpg',
  'https://javabasketballasia.com/asset/banner/banner_69d46c7e8f6ac.jpg',
];

const SIGNATURE_PLAYERS = [
  'https://i.pinimg.com/736x/00/f2/2b/00f22b936df2c0b112162727f5751800.jpg',
  'https://i.pinimg.com/736x/b8/01/af/b801afcd51d9424424eb7cf69ae58fa7.jpg',
  'https://i.pinimg.com/736x/0c/f5/42/0cf542bf3867ce1126a81a5faf64742c.jpg',
];

const BLOGS = [
  { id: 1, title: 'Mengenal JA 3 Jurassic Park, Kolaborasi Epik NIKE', date: 'April 13, 2026', excerpt: 'Kehadiran JA 3 Jurassic Park di kancah sepatu basket dunia seketika mencuri perhatian banyak penggemar sneakers...', img: 'https://i.pinimg.com/736x/9b/fa/37/9bfa3718e3c6d511f59fdc35eecba23b.jpg', link: 'https://hoopsindonesia.co.id/article/mengenal-ja-3-jurassic-park-kolaborasi-epik-nike', author: 'Marketing' },
  { id: 2, title: 'adidas Damian Lillard: Sepatu Signature Kece dari Court ke Street', date: 'February 24, 2026', excerpt: 'Bicara soal sepatu signature dari adidas, kurang lengkap rasanya jika tidak menyebut...', img: 'https://i.pinimg.com/736x/97/1a/70/971a70de29d55e12a330b7930d307fda.jpg', link: 'https://hoopsindonesia.co.id/article/adidas-damian-lillard-sepatu-signature-kece-dari-court-ke-street', author: 'Marketing' },
  { id: 3, title: 'Kaki Lebar? Ini Cara Memilih Sepatu Basket yang Benar', date: 'December 25, 2025', excerpt: 'Sepatu basket yang cocok untuk kaki lebar sering jadi teka-teki paling menyebalkan...', img: 'https://i.pinimg.com/736x/89/e7/8f/89e78f2cbbcbd1a90c147d615567fefe.jpg', link: 'https://hoopsindonesia.co.id/article/kaki-lebar-ini-cara-memilih-sepatu-basket-yang-benar-plus-rekomendasinya', author: 'Marketing' },
  { id: 4, title: 'Mengulik Cerita di Balik Nike Lebron 23: Tema, dan Konsep Desainnya', date: 'January 26, 2026', excerpt: 'Musim gugur 2025 menjadi momen yang dinantikan penggemar sepatu basket dengan hadirnya...', img: 'https://i.pinimg.com/736x/89/e7/8f/89e78f2cbbcbd1a90c147d615567fefe.jpg', link: 'https://hoopsindonesia.co.id/article/mengulik-cerita-di-balik-nike-lebron-23-tema-dan-konsep-desainnya', author: 'Marketing' },
  { id: 5, title: 'Mengulik Inovasi & Teknologi di Balik Sepatu Basket Nike Book 2', date: 'February 23, 2026', excerpt: 'Pada bulan Januari 2026, Nike secara resmi meluncurkan sepatu basket Nike Book 2...', img: 'https://i.pinimg.com/736x/f0/aa/35/f0aa3536ae553478a553d668b09cefc0.jpg', link: 'https://hoopsindonesia.co.id/article/mengulik-inovasi-teknologi-di-balik-sepatu-basket-nike-book2', author: 'Marketing' },
];

const USER_COLORS = ['#FFB162', '#A35139', '#2C3B4D', '#4A90D9', '#6B8E23', '#CD5C5C', '#708090', '#DAA520'];

function getProductById(id) {
  for (const brand of BRANDS) {
    for (const cat of brand.categories) {
      const p = cat.products.find(p => p.id === id);
      if (p) return { ...p, brand: brand.name, category: cat.name };
    }
  }
  return null;
}

function formatRupiah(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function getUserColor(name) {
  if (!name) return USER_COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return USER_COLORS[Math.abs(hash) % USER_COLORS.length];
}

/* =============================================
   API SERVICE
============================================= */
const API_BASE = '/api';

const api = {
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },
  register: async (data) => {
    const res = await fetch(`${API_BASE}/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
};

/* =============================================
   COMPONENTS
============================================= */

// --- Navbar ---
function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount, notifications, wishlist } = useContext(CartContext);
  const [showDropdown, setShowDropdown] = useState(null);
  const [showNotif, setShowNotif] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const navBrands = BRANDS.map(b => ({ name: b.name, categories: b.categories.map(c => c.name) }));

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <img src="https://i.pinimg.com/736x/4f/da/97/4fda97e9d454a0e000838feb9d69ecb7.jpg" alt="Ballers Pasundan" />
          <div className="nav-logo-text">
            <span className="logo-name">Ballers Pasundan</span>
            <span className="logo-sub">Basketball Footwear</span>
          </div>
        </Link>

        <div className="nav-links">
          {navBrands.map(b => (
            <div key={b.name} className="nav-dropdown"
              onMouseEnter={() => setShowDropdown(b.name)}
              onMouseLeave={() => setShowDropdown(null)}>
              <span className="nav-link">{b.name} <ChevronDown size={12} /></span>
              {showDropdown === b.name && (
                <div className="dropdown-menu">
                  {b.categories.map(c => (
                    <Link key={c} to={`/category/${b.name.toLowerCase().replace(' ', '-')}/${c.toLowerCase().replace(/ /g, '-')}`}
                      className="dropdown-item" onClick={() => setShowDropdown(null)}>{c}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link to="/blog" className="nav-link">BLOG</Link>
        </div>

        <div className="nav-right">
          <div className="nav-search">
            <Search size={16} />
            <input placeholder="Product Name | Article" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && searchQuery) navigate(`/search/${searchQuery}`); }} />
          </div>

          <Link to="/cart" className="nav-icon-btn">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>

          <div className="nav-icon-btn" onClick={() => setShowNotif(!showNotif)} style={{ position: 'relative' }}>
            <Bell size={20} />
            {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
            {showNotif && (
              <div className="notif-dropdown">
                <div className="notif-header"><Bell size={16} /> NOTIFICATION</div>
                {notifications.length === 0 ? <p className="notif-empty">No new notification</p> :
                  notifications.slice(-5).reverse().map(n => <div key={n.id} className="notif-item">{n.text}</div>)}
              </div>
            )}
          </div>

          <Link to="/wishlist" className="nav-icon-btn">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>

          {user ? (
            <div className="nav-user" onClick={() => setShowUserMenu(!showUserMenu)}>
              <div className="user-avatar" style={{ background: getUserColor(user.name) }}>
                {user.name?.substring(0, 2).toUpperCase()}
              </div>
              {showUserMenu && (
                <div className="user-menu">
                  <Link to="/profile" className="user-menu-item"><User size={16} /> Profile</Link>
                  <div className="user-menu-item" onClick={logout}><LogOut size={16} /> Logout</div>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-btns">
              <Link to="/login" className="btn-auth">Login</Link>
              <Link to="/register" className="btn-auth btn-signup">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

// --- Auth Modal wrapper ---
function AuthPage({ type }) {
  const { login: authLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState(type === 'login'
    ? { email: '', password: '', username: '' }
    : { name: '', username: '', email: '', phone: '', password: '', confirmPassword: '' }
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const bgImg = 'https://i.pinimg.com/736x/d1/fd/34/d1fd34ccb5b2e41d0d057011fb26a04a.jpg';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (type === 'register') {
        if (form.password !== form.confirmPassword) { setError('Passwords do not match'); setLoading(false); return; }
        const res = await api.register({ name: form.name, username: form.username, email: form.email, phone: form.phone, password: form.password });
        if (res.success) { navigate('/login'); }
        else { setError(res.message || 'Registration failed'); }
      } else {
        const res = await api.login(form.email, form.password);
        if (res.success) {
          const userData = res.payload?.user || res.payload;
          const token = res.payload?.token || '';
          authLogin(userData, token);
          navigate('/');
        } else { setError(res.message || 'Login failed'); }
      }
    } catch (err) {
      setError('Server error. Make sure backend is running on port 3000.');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page" style={{ backgroundImage: `url(${bgImg})` }}>
      <div className="auth-blur" />
      <div className="auth-modal">
        <div className="auth-modal-header">
          <h2>{type === 'login' ? 'Login' : 'Sign Up'}</h2>
          <X size={24} className="auth-close" onClick={() => navigate('/')} />
        </div>
        <div className="auth-modal-body">
          <img src="https://i.pinimg.com/736x/4f/da/97/4fda97e9d454a0e000838feb9d69ecb7.jpg" className="auth-logo" alt="Logo" />
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            {type === 'register' && (
              <>
                <div className="form-row">
                  <div className="form-group"><label>Full Name</label><input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" /></div>
                  <div className="form-group"><label>Username</label><input required value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="Your username" /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label>Email</label><input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Your valid email" /><small>This email will be used for login</small></div>
                  <div className="form-group"><label>Phone</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label>Set Password</label><input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" /><small>8 char's minimum</small></div>
                  <div className="form-group"><label>Confirm Password</label><input type="password" required value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} placeholder="Must be the same" /></div>
                </div>
              </>
            )}
            {type === 'login' && (
              <>
                <div className="form-group"><label>Email</label><input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" /></div>
                <div className="form-group"><label>Password</label><input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" /></div>
              </>
            )}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Please Wait...' : type === 'login' ? 'Login →' : 'Register →'}
            </button>
          </form>
          <div className="auth-divider"><span>OR</span></div>
          <Link to={type === 'login' ? '/register' : '/login'} className="btn-switch">
            {type === 'login' ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
          </Link>
        </div>
      </div>
    </div>
  );
}

// --- Hero Carousel ---
function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx(i => (i + 1) % BANNERS.length), 4000); return () => clearInterval(t); }, []);
  return (
    <div className="hero-carousel">
      {BANNERS.map((b, i) => <img key={i} src={b} className={`hero-img ${i === idx ? 'active' : ''}`} alt="" />)}
      <button className="hero-arrow left" onClick={() => setIdx(i => (i - 1 + BANNERS.length) % BANNERS.length)}><ChevronLeft /></button>
      <button className="hero-arrow right" onClick={() => setIdx(i => (i + 1) % BANNERS.length)}><ChevronRight /></button>
      <div className="hero-dots">{BANNERS.map((_, i) => <span key={i} className={`dot ${i === idx ? 'active' : ''}`} onClick={() => setIdx(i)} />)}</div>
    </div>
  );
}

// --- Product Card ---
function ProductCard({ product }) {
  const { toggleWishlist, wishlist } = useContext(CartContext);
  const isWished = wishlist.some(i => i.id === product.id);
  const discountedPrice = product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name} />
      </div>
      <div className="product-info">
        <h4>{product.name}</h4>
        <p className="product-price">
          {formatRupiah(discountedPrice)}
          {product.discount > 0 && <span className="price-original">{formatRupiah(product.price)}</span>}
        </p>
        {product.discount > 0 && <span className="discount-badge">Multiple Disc. {product.discount}%</span>}
      </div>
      <button className="wishlist-btn" onClick={e => { e.preventDefault(); toggleWishlist(product); }}>
        <Heart size={18} fill={isWished ? '#FFB162' : 'none'} color={isWished ? '#FFB162' : '#999'} />
      </button>
    </Link>
  );
}

// --- Home Page ---
function HomePage() {
  const { user } = useContext(AuthContext);
  const sigRef = useRef(null);

  return (
    <div className="home-page">
      {user && (
        <div className="welcome-bar">
          <span>Hi, <strong>{user.name || user.username}</strong></span>
          <img src="https://i.pinimg.com/736x/ce/84/ec/ce84ec015bc6b648e09eee325704a8e3.jpg" alt=""
            className="welcome-avatar" style={{ borderColor: getUserColor(user.name) }} />
        </div>
      )}

      <HeroCarousel />

      {/* Signature Players */}
      <section className="section">
        <div className="section-header"><Users size={24} /><h3>SIGNATURE PLAYER</h3></div>
        <div className="sig-scroll" ref={sigRef}>
          {SIGNATURE_PLAYERS.map((s, i) => <img key={i} src={s} className="sig-img" alt="" />)}
        </div>
        <div className="sig-bars">
          {[0, 1, 2].map(i => <span key={i} className="sig-bar" />)}
        </div>
      </section>

      {/* Shop by Brand */}
      <section className="section">
        <div className="section-header"><Package size={24} /><h3>SHOP BY BRAND</h3></div>
        <div className="brand-grid">
          {BRANDS.map(b => (
            <Link key={b.name} to={`/category/${b.name.toLowerCase().replace(' ', '-')}/${b.categories[0].name.toLowerCase().replace(/ /g, '-')}`} className="brand-logo-card">
              <img src={b.logo} alt={b.name} />
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Blog */}
      <section className="section">
        <div className="section-header"><Star size={24} /><h3>NEWS & ARTICLE</h3></div>
        <div className="blog-grid">
          {BLOGS.slice(0, 3).map(b => (
            <Link key={b.id} to={`/blog/${b.id}`} className="blog-card">
              <img src={b.img} alt={b.title} />
              <h4>{b.title.length > 50 ? b.title.substring(0, 50) + '...' : b.title}</h4>
              <p className="blog-date">Date : {b.date}</p>
              <p className="blog-excerpt">{b.excerpt.substring(0, 80)}...</p>
              <span className="read-more">... read more</span>
              <p className="blog-author">Author : {b.author}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

// --- Category Page ---
function CategoryPage() {
  const { brandSlug, catSlug } = useParams();
  let brand = BRANDS.find(b => b.name.toLowerCase().replace(' ', '-') === brandSlug);
  let category = brand?.categories.find(c => c.name.toLowerCase().replace(/ /g, '-') === catSlug);
  if (!brand || !category) return <div className="not-found"><h2>Category not found</h2><Link to="/">Back to Home</Link></div>;

  return (
    <div className="category-page">
      <div className="cat-hero"><img src={category.header} alt={category.name} /></div>
      <div className="cat-breadcrumb"><Link to="/">HOME</Link> / <span>{category.name}</span></div>
      <h2 className="cat-title">{category.name}</h2>
      <p className="cat-desc">{category.desc}</p>
      <div className="products-grid">
        {category.products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

// --- Product Detail ---
function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const product = getProductById(id);
  const [selectedSize, setSelectedSize] = useState(null);
  const isWished = wishlist.some(i => i.id === product?.id);

  if (!product) return <div className="not-found"><h2>Product not found</h2><Link to="/">Back</Link></div>;

  const discountedPrice = product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price;

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    if (!selectedSize) { alert('Please select a size'); return; }
    addToCart(product, selectedSize);
  };

  const handleCheckout = () => {
    handleAddToCart();
    navigate('/cart');
  };

  return (
    <div className="product-detail">
      <div className="pd-images">
        <img src={product.img} alt={product.name} className="pd-main-img" />
      </div>
      <div className="pd-info">
        <h1>{product.name}</h1>
        <div className="pd-meta">
          <span className="pd-cat">FOOTWEAR, {product.category}</span>
          {product.tag && <span className="pd-tag">{product.tag}</span>}
        </div>
        <p className="pd-desc">Premium basketball performance shoe designed for explosive play on the court. Features responsive cushioning, durable rubber outsole, and a sleek design that transitions from court to street.</p>
        <p className="pd-price">{formatRupiah(discountedPrice)}</p>
        {product.discount > 0 && <span className="discount-badge">Multiple Disc. {product.discount}%</span>}

        <div className="pd-sizes">
          <p>Size Group: <strong>US</strong></p>
          <p className="size-label">Size: {selectedSize ? selectedSize : <span className="text-muted">not selected</span>}</p>
          <div className="size-grid">
            {product.sizes.map(s => (
              <button key={s} className={`size-btn ${selectedSize === s ? 'active' : ''}`} onClick={() => setSelectedSize(s)}>{s}</button>
            ))}
          </div>
          <p className="avail">✓ Available</p>
        </div>

        <div className="pd-actions">
          <button className="btn-add-cart" onClick={handleAddToCart}><ShoppingCart size={18} /> Add to Cart</button>
          <button className="btn-checkout" onClick={handleCheckout}><CreditCard size={18} /> Checkout →</button>
        </div>

        <button className="btn-wishlist-full" onClick={() => toggleWishlist(product)}>
          <Heart size={18} fill={isWished ? '#FFB162' : 'none'} /> {isWished ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </button>
      </div>
    </div>
  );
}

// --- Cart Page ---
function CartPage() {
  const { cart, removeFromCart, updateQty, setCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [paid, setPaid] = useState(false);

  const total = cart.reduce((s, i) => {
    const dp = i.discount > 0 ? i.price * (1 - i.discount / 100) : i.price;
    return s + dp * i.qty;
  }, 0);

  const handleCheckout = () => {
    if (!user) { navigate('/login'); return; }
    setPaid(true);
    setTimeout(() => { setCart([]); setPaid(false); }, 3000);
  };

  if (paid) return (
    <div className="checkout-success">
      <h2>🎉 Payment Successful!</h2>
      <p>Thank you for your order. Redirecting...</p>
    </div>
  );

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p className="empty-cart">Your cart is empty. <Link to="/">Continue Shopping</Link></p> : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item, i) => {
              const dp = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price;
              return (
                <div key={`${item.id}-${item.size}`} className="cart-item">
                  <img src={item.img} alt={item.name} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{formatRupiah(dp)}</p>
                    {item.discount > 0 && <span className="discount-badge sm">Disc. {item.discount}%</span>}
                    <p className="cart-size">Size: {item.size}</p>
                  </div>
                  <div className="cart-qty">
                    <button onClick={() => updateQty(item.id, item.size, -1)}><Minus size={14} /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.size, 1)}><Plus size={14} /></button>
                  </div>
                  <button className="cart-remove" onClick={() => removeFromCart(item.id, item.size)}><Trash2 size={16} /> Remove</button>
                </div>
              );
            })}
          </div>
          <div className="cart-summary">
            <h3><ShoppingCart size={18} /> Summary</h3>
            <div className="summary-row"><span>Total ({cart.reduce((s, i) => s + i.qty, 0)} item{cart.length > 1 ? 's' : ''}):</span><span>{formatRupiah(total)}</span></div>
            <div className="summary-row"><span>Voucher:</span><span>-Rp 0</span></div>
            <div className="summary-row"><span>Shipping:</span><span>Rp 0</span></div>
            <div className="summary-total"><span>Grand Total:</span><span className="grand-total">{formatRupiah(total)}</span></div>
            <button className="btn-primary" onClick={handleCheckout}>Checkout →</button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Profile Page ---
function ProfilePage() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="profile-page">
      <div className="profile-sidebar">
        <div className="profile-avatar" style={{ background: getUserColor(user.name) }}>
          {user.name?.substring(0, 2).toUpperCase()}
        </div>
        <h3>{user.name}</h3>
        <span className="profile-role">Customer</span>
        <nav className="profile-nav">
          <span className="profile-nav-item active"><User size={16} /> Profile</span>
          <Link to="/cart" className="profile-nav-item"><ShoppingCart size={16} /> Cart</Link>
          <Link to="/wishlist" className="profile-nav-item"><Heart size={16} /> Wishlist</Link>
        </nav>
      </div>
      <div className="profile-main">
        <h2><User size={20} /> Profile</h2>
        <div className="profile-section">
          <h4>Personal Data</h4>
          <div className="profile-field"><span>Name</span><strong>{user.name}</strong></div>
          <div className="profile-field"><span>Username</span><strong>{user.username || '-'}</strong></div>
          <div className="profile-field"><span>Email</span><strong>{user.email} <span className="verified">Verified</span></strong></div>
          <div className="profile-field"><span>Phone</span><strong>{user.phone || 'Not Set'}</strong></div>
        </div>
        <button className="btn-logout" onClick={() => { logout(); navigate('/'); }}><LogOut size={16} /> Logout</button>
      </div>
    </div>
  );
}

// --- Wishlist ---
function WishlistPage() {
  const { wishlist } = useContext(CartContext);
  return (
    <div className="wishlist-page">
      <h2><Heart size={20} /> Wishlist</h2>
      {wishlist.length === 0 ? <p className="empty-cart">No items in wishlist. <Link to="/">Browse Products</Link></p> :
        <div className="products-grid">{wishlist.map(p => <ProductCard key={p.id} product={p} />)}</div>}
    </div>
  );
}

// --- Blog Page ---
function BlogPage() {
  const [search, setSearch] = useState('');
  const filtered = BLOGS.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="blog-page">
      <div className="blog-header-icon">📰</div>
      <h2>NEWS & ARTICLE</h2>
      <div className="blog-search"><Search size={16} /><input placeholder="Search by Title | Description" value={search} onChange={e => setSearch(e.target.value)} /></div>
      <div className="blog-grid full">{filtered.map(b => (
        <Link key={b.id} to={`/blog/${b.id}`} className="blog-card">
          <img src={b.img} alt={b.title} />
          <h4>{b.title.length > 45 ? b.title.substring(0, 45) + '...' : b.title}</h4>
          <p className="blog-date">Date : {b.date}</p>
          <p className="blog-excerpt">{b.excerpt.substring(0, 80)}...</p>
          <span className="read-more">... read more</span>
          <p className="blog-author">Author : {b.author}</p>
        </Link>
      ))}</div>
    </div>
  );
}

function BlogDetailPage() {
  const { id } = useParams();
  const blog = BLOGS.find(b => b.id === parseInt(id));
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  if (!blog) return <div className="not-found"><h2>Article not found</h2></div>;

  return (
    <div className="blog-detail">
      <img src={blog.img} alt={blog.title} className="blog-detail-img" />
      <h1>{blog.title}</h1>
      <p className="blog-date">Date : {blog.date}</p>
      <p className="blog-detail-content">{blog.excerpt} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p className="blog-author">Author : {blog.author}</p>
      <div className="blog-like">
        <button className={`like-btn ${liked ? 'liked' : ''}`} onClick={() => { setLiked(!liked); setLikes(l => liked ? l - 1 : l + 1); }}>
          <Heart size={18} fill={liked ? '#FFB162' : 'none'} /> Like
        </button>
        <span>{likes} likes</span>
      </div>
      <a href={blog.link} target="_blank" rel="noopener" className="blog-source">Read original article →</a>
    </div>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brands">
        {BRANDS.map(b => <img key={b.name} src={b.logo} alt={b.name} className="footer-brand-logo" />)}
      </div>
      <div className="footer-links">
        <span>Term of Use</span><span>|</span><span>Return Policy</span><span>|</span>
        <span>Size Guide</span><span>|</span><span>About Us</span><span>|</span><span>Contact</span>
      </div>
      <div className="footer-copy">
        © 2026, Ballers Pasundan. By <strong>Sabbia Meilandri Putri Delarosya</strong>
      </div>
    </footer>
  );
}

// --- Search Page ---
function SearchPage() {
  const { query } = useParams();
  const allProducts = BRANDS.flatMap(b => b.categories.flatMap(c => c.products));
  const results = allProducts.filter(p => p.name.toLowerCase().includes(query?.toLowerCase() || ''));
  return (
    <div className="search-page">
      <h2>Search results for: "{query}"</h2>
      {results.length === 0 ? <p>No products found.</p> :
        <div className="products-grid">{results.map(p => <ProductCard key={p.id} product={p} />)}</div>}
    </div>
  );
}

/* =============================================
   APP
============================================= */
export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="app">
            <Routes>
              <Route path="/login" element={<AuthPage type="login" />} />
              <Route path="/register" element={<AuthPage type="register" />} />
              <Route path="*" element={
                <>
                  <Navbar />
                  <main className="main-content">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/category/:brandSlug/:catSlug" element={<CategoryPage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/wishlist" element={<WishlistPage />} />
                      <Route path="/blog" element={<BlogPage />} />
                      <Route path="/blog/:id" element={<BlogDetailPage />} />
                      <Route path="/search/:query" element={<SearchPage />} />
                    </Routes>
                  </main>
                  <Footer />
                </>
              } />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
