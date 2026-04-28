import './App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">🫒</span>
        <span className="logo-text">Olive</span>
      </div>
      <ul className="nav-links">
        <li><a href="#">Solutions ▾</a></li>
        <li><a href="#">Features</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Blog ▾</a></li>
        <li><a href="#">Restaurants</a></li>
        <li><a href="#">Food ▾</a></li>
      </ul>
      <div className="nav-right">
        <button className="sign-in-btn">Sign in</button>
        <button className="get-olive-btn">Get Olive →</button>
      </div>
    </nav>
  );
}

function SocialProof() {
  return (
    <div className="social-proof">
      <div className="avatars">
        <div className="avatar a1">A</div>
        <div className="avatar a2">B</div>
        <div className="avatar a3">C</div>
        <div className="avatar a4">D</div>
        <div className="avatar a5">E</div>
      </div>
      <p>Trusted by thousands of healthy families</p>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="phone-wrapper">
      <div className="phone-side phone-left"></div>
      <div className="phone-main">
        <div className="phone-notch"></div>
        <div className="phone-content">
          <div className="product-row">
            <div className="product-img">🌿</div>
            <div>
              <p className="product-name">Fig and Olive Crackers, Fig and Olive</p>
              <p className="product-brand">Lesley Stowe</p>
            </div>
          </div>
          <div className="score-row">
            <div className="score-badge">
              <span className="score-num">46</span>
              <span className="score-label">/100</span>
            </div>
            <div className="score-bar">
              <div className="bar-fill" style={{ width: '46%' }}></div>
            </div>
          </div>
          <hr className="divider" />
          <div className="oliver-section">
            <div className="oliver-avatar">O</div>
            <div>
              <p className="oliver-name">Oliver Says:</p>
              <p className="oliver-text">
                "This product's low score mainly comes from the processed sugars,
                like honey and brown sugar, which can impact your family's health..."
              </p>
            </div>
          </div>
          <p className="breakdown-title">Breakdown</p>
          {[
            { label: 'Sugars', width: '75%', color: '#e07b5a' },
            { label: 'Additives', width: '40%', color: '#e0c35a' },
            { label: 'Nutrients', width: '55%', color: '#5ac47a' },
          ].map((item) => (
            <div className="bar-row" key={item.label}>
              <span className="bar-label">{item.label}</span>
              <div className="bar-bg">
                <div className="bar-colored" style={{ width: item.width, background: item.color }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="phone-side phone-right"></div>
    </div>
  );
}

function App() {
  return (
    <div className="page">
      <Navbar />
      <section className="hero">
        <SocialProof />
        <h1>The Safest Way to<br />Shop for Groceries</h1>
        <p className="hero-sub">
          Use the Olive Food Scanner App to Instantly Eliminate Harmful
          Ingredients from Your Family's Diet and Get Expert-Backed Food Insights
        </p>
        <div className="cta-row">
          <button className="ios-btn">🍎 Download for iOS</button>
          <a href="#" className="community-link">Join the Olive Community →</a>
        </div>
        <PhoneMockup />
      </section>
    </div>
  );
}

export default App;