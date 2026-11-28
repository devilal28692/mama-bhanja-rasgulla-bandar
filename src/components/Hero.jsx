import "./Hero.css";
<section className="hero" id="home"></section>

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">Welcome to Mama Bhanja</p>

        <h1>
          मिठास का नाम,
          <span> Mama Bhanja Rasgulla Bandar</span>
        </h1>

        <p className="hero-description">
          हर मिठाई में प्यार, हर स्वाद में खुशियाँ।
          आइए और हमारी स्वादिष्ट मिठाइयों का आनंद लीजिए।
        </p>

        <button className="hero-button">Explore Sweets</button>
      </div>

      <div className="hero-image">
        🍬
        <div className="hero-badge">Fresh & Delicious</div>
      </div>
    </section>
  );
}

export default Hero;