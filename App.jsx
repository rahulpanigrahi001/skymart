const { useState, useMemo } = React;

// --- Shared Logo Component ---
const Logo = ({ onClick }) => (
  <div className="logo" onClick={onClick}>
    <div className="logo-badge">⚡</div>
    <span>SkyMart</span>
  </div>
);

// --- Shared Navigation Bar ---
const HeaderNav = ({ activePage, onNavigate, user, cartCount }) => (
  <nav className="navbar">
    <Logo onClick={() => onNavigate('home')} />
    <ul className="nav-links">
      <li className={activePage === 'home' ? 'active' : ''} onClick={() => onNavigate('home')}>Home</li>
      <li className={activePage === 'shop' ? 'active' : ''} onClick={() => onNavigate('shop')}>Shop</li>
      <li className={activePage === 'about' ? 'active' : ''} onClick={() => onNavigate('about')}>About</li>
    </ul>
    <div className="nav-controls">
      <div className="avatar-badge">{user ? user.name[0].toUpperCase() : 'R'}</div>
      <button className="icon-btn" onClick={() => onNavigate('shop')} title="View Cart">
        🛒
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </button>
      <button className="icon-btn" onClick={() => onNavigate('login')} title="Sign Out">🚪</button>
    </div>
  </nav>
);

// --- 1. SIGN IN PAGE ---
const LoginPage = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name: email.split('@')[0] || 'User', email });
    onNavigate('home');
  };

  return (
    <div className="login-split-page">
      <div className="login-left-banner">
        <Logo onClick={() => onNavigate('home')} />
        <div className="banner-content">
          <p className="tag">WELCOME BACK</p>
          <h1>Shop the future.<br /><span>Today.</span></h1>
          <p>Thousands of products, lightning-fast delivery, and prices that make your wallet happy.</p>
          <div className="stats-row">
            <div className="stat-box"><h3>20K+</h3><p>Products</p></div>
            <div className="stat-box"><h3>50K+</h3><p>Users</p></div>
            <div className="stat-box"><h3>4.9★</h3><p>Rating</p></div>
          </div>
        </div>
      </div>

      <div className="auth-right-form">
        <div className="auth-card-box">
          <h2>Sign in</h2>
          <p className="sub">Enter your credentials to continue</p>
          <form onSubmit={handleSubmit}>
            <div className="input-field">
              <span className="input-icon">✉</span>
              <input 
                type="email" 
                placeholder="Email address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="input-field">
              <span className="input-icon">🔒</span>
              <input type="password" placeholder="Password" required />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Sign in →</button>
          </form>
          <div className="auth-switch-link">
            Don't have an account? <span onClick={() => onNavigate('signup')}>Create one</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 2. SIGNUP PAGE ---
const SignupPage = ({ onNavigate, onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name: name || 'User', email });
    onNavigate('home');
  };

  return (
    <div className="signup-page-wrapper">
      <Logo onClick={() => onNavigate('home')} />
      <div className="auth-card-box">
        <h2>Create account</h2>
        <p className="sub">Join SkyMart and start shopping</p>
        <form onSubmit={handleSubmit}>
          <div className="input-field">
            <span className="input-icon">👤</span>
            <input 
              type="text" 
              placeholder="Full name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          <div className="input-field">
            <span className="input-icon">✉</span>
            <input 
              type="email" 
              placeholder="Email address" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="input-field">
            <span className="input-icon">🔒</span>
            <input type="password" placeholder="Password (min 6 chars)" required />
          </div>
          <div className="input-field">
            <span className="input-icon">🔒</span>
            <input type="password" placeholder="Confirm password" required />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Create Account →</button>
        </form>
        <div className="auth-switch-link">
          Already have an account? <span onClick={() => onNavigate('login')}>Sign in</span>
        </div>
      </div>
    </div>
  );
};

// --- 3. HOME PAGE ---
const HomePage = ({ onNavigate, user, onAddToCart, cartItems }) => {
  const products = window.appProducts;
  const categories = [
    { name: "Electronics", count: "17 items", icon: "🖥️" },
    { name: "Clothing", count: "2 items", icon: "📦" },
    { name: "Furniture", count: "3 items", icon: "📦" },
    { name: "Home", count: "14 items", icon: "📦" }
  ];

  const totalCartValue = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="page-container">
      <HeaderNav activePage="home" onNavigate={onNavigate} user={user} cartCount={cartItems.length} />

      <section className="hero-banner">
        <div>
          <span style={{ color: 'var(--accent-lime)', fontWeight: 800, fontSize: '0.8rem' }}>GOOD EVENING 👏</span>
          <h2>Welcome back,<br />{user ? user.name : 'r'}!</h2>
          <p>Discover today's picks — hand-curated products across electronics, fashion, and more.</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-primary" onClick={() => onNavigate('shop')}>Shop Now →</button>
            <button className="btn-secondary" onClick={() => onNavigate('shop')}>View All Products</button>
          </div>
        </div>
        <div className="hero-stats-column">
          <div className="side-badge"><h4>20+</h4><p>Products Available</p></div>
          <div className="side-badge"><h4>Free</h4><p>Delivery on ₹999+</p></div>
        </div>
      </section>

      <div className="dash-grid">
        <div className="dash-card"><span>📦</span><h3>{cartItems.length}</h3><p>Cart Items In your bag</p></div>
        <div className="dash-card"><span>📈</span><h3>${totalCartValue.toFixed(2)}</h3><p>Cart Value Ready to checkout</p></div>
        <div className="dash-card"><span>⭐</span><h3>5</h3><p>Top Products Highly rated</p></div>
        <div className="dash-card"><span>🏷️</span><h3>6</h3><p>Categories To explore</p></div>
      </div>

      <div className="section-title-bar">
        <h3>Shop by Category</h3>
        <span onClick={() => onNavigate('shop')}>View All →</span>
      </div>
      <div className="categories-grid">
        {categories.map((c, i) => (
          <div key={i} className="cat-card" onClick={() => onNavigate('shop')}>
            <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
            <h5>{c.name}</h5>
            <p>{c.count}</p>
          </div>
        ))}
      </div>

      <footer className="footer">
        <Logo onClick={() => onNavigate('home')} />
        <p>© 2026 SkyMart • Built with React + Redux + TanStack Query</p>
      </footer>
    </div>
  );
};

// --- 4. SHOP / ALL PRODUCTS PAGE ---
const ShopPage = ({ onNavigate, user, onAddToCart, cartItems }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Featured');

  const products = window.appProducts;

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
      .filter(p => category === 'All' || p.category === category)
      .sort((a, b) => {
        if (sort === 'LowToHigh') return a.price - b.price;
        if (sort === 'HighToLow') return b.price - a.price;
        return b.rating - a.rating;
      });
  }, [search, category, sort]);

  return (
    <div className="page-container">
      <HeaderNav activePage="shop" onNavigate={onNavigate} user={user} cartCount={cartItems.length} />

      <div className="shop-header">
        <h1>All Products</h1>
        <p>{filteredProducts.length} products found</p>
      </div>

      <div className="filter-bar">
        <div className="input-field" style={{ flex: 2 }}>
          <span className="input-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
          />
        </div>
        <div className="input-field" style={{ flex: 1 }}>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Furniture">Furniture</option>
            <option value="Home">Home</option>
            <option value="Sports">Sports</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
        <div className="input-field" style={{ flex: 1 }}>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="Featured">Featured</option>
            <option value="LowToHigh">Price: Low to High</option>
            <option value="HighToLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map((p) => (
          <div key={p.id} className="product-card">
            <span className="category-pill">{p.category}</span>
            <div className="img-container">
              <img src={p.image} alt={p.name} />
            </div>
            <h4>{p.name}</h4>
            <div className="rating-row">★ {p.rating} ({p.reviews})</div>
            <div className="card-bottom">
              <span className="price">${p.price.toFixed(2)}</span>
              <button className="btn-add" onClick={() => onAddToCart(p)}>+ Add</button>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <Logo onClick={() => onNavigate('home')} />
        <p>© 2026 SkyMart • Built with React + Redux + TanStack Query</p>
      </footer>
    </div>
  );
};

// --- 5. ABOUT US PAGE ---
const AboutPage = ({ onNavigate, user, cartItems }) => {
  const team = window.appTeam;

  return (
    <div className="page-container">
      <HeaderNav activePage="about" onNavigate={onNavigate} user={user} cartCount={cartItems.length} />

      <div className="about-hero">
        <div style={{ margin: '0 auto 16px auto' }} className="logo-badge">⚡</div>
        <h1>About <span>SkyMart</span></h1>
        <p>SkyMart is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.</p>
      </div>

      <div className="stats-row" style={{ margin: '30px 0' }}>
        <div className="stat-box"><h3>20K+</h3><p>Products</p></div>
        <div className="stat-box"><h3>50K+</h3><p>Happy Customers</p></div>
        <div className="stat-box"><h3>4.9</h3><p>Avg. Rating</p></div>
        <div className="stat-box"><h3>99%</h3><p>On-time Delivery</p></div>
      </div>

      <div className="story-box">
        <h2>Our Story</h2>
        <p>SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: <i>what if shopping online was actually enjoyable?</i></p>
        <p>Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don't require a second mortgage.</p>
      </div>

      <h3 style={{ textAlign: 'center', marginTop: '40px' }}>What We Stand For</h3>
      <div className="values-grid">
        <div className="value-card">🛡️ <h4>Trust</h4><p>Quality and authentic items only.</p></div>
        <div className="value-card">⚡ <h4>Speed</h4><p>Lightning fast order fulfillment.</p></div>
        <div className="value-card">💚 <h4>Community</h4><p>Customer satisfaction prioritized.</p></div>
        <div className="value-card">⭐ <h4>Quality</h4><p>Curated top-grade essentials.</p></div>
      </div>

      <h3 style={{ textAlign: 'center', marginTop: '40px' }}>Meet the Team</h3>
      <div className="team-grid">
        {team.map((member, i) => (
          <div key={i} className="team-card">
            <div className="team-avatar" style={{ backgroundColor: member.color }}>{member.letter}</div>
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </div>
        ))}
      </div>

      <div className="bottom-cta">
        <h2>Ready to shop?</h2>
        <p>Explore thousands of products at unbeatable prices.</p>
        <button className="btn-primary" onClick={() => onNavigate('shop')}>Browse Products →</button>
      </div>

      <footer className="footer">
        <Logo onClick={() => onNavigate('home')} />
        <p>© 2026 SkyMart • Built with React + Redux + TanStack Query</p>
      </footer>
    </div>
  );
};

// --- MAIN APPLICATION APP ---
function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState({ name: 'Rohan', email: 'rohan@skymart.com' });
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <div>
      {currentPage === 'login' && (
        <LoginPage onNavigate={setCurrentPage} onLogin={setUser} />
      )}
      {currentPage === 'signup' && (
        <SignupPage onNavigate={setCurrentPage} onLogin={setUser} />
      )}
      {currentPage === 'home' && (
        <HomePage 
          onNavigate={setCurrentPage} 
          user={user} 
          onAddToCart={handleAddToCart} 
          cartItems={cartItems} 
        />
      )}
      {currentPage === 'shop' && (
        <ShopPage 
          onNavigate={setCurrentPage} 
          user={user} 
          onAddToCart={handleAddToCart} 
          cartItems={cartItems} 
        />
      )}
      {currentPage === 'about' && (
        <AboutPage 
          onNavigate={setCurrentPage} 
          user={user} 
          cartItems={cartItems} 
        />
      )}
    </div>
  );
}

// Render Application Component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);