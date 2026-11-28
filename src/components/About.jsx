import "./About.css";
  <section className="about-section" id="about"></section>

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img src="/images/rasgulla.jpg" alt="Our sweets" />
      </div>

      <div className="about-content">
        <p className="about-tag">ABOUT OUR SHOP</p>

        <h2>
          मिठास जो रिश्तों को
          <span> जोड़ती है</span>
        </h2>

        <p>
          Mama Bhanja Rasgulla Bandar में हम अपने ग्राहकों को
          स्वादिष्ट, ताज़ी और अच्छी गुणवत्ता वाली मिठाइयाँ
          उपलब्ध कराने का प्रयास करते हैं।
        </p>

        <p>
          हमारी मिठाइयाँ प्यार, स्वाद और खुशी का प्रतीक हैं।
          हर खास मौके को मीठा बनाने के लिए हम आपके साथ हैं।
        </p>

        <div className="about-features">
          <div>
            <h3>✨</h3>
            <p>Fresh Sweets</p>
          </div>

          <div>
            <h3>❤️</h3>
            <p>Made with Love</p>
          </div>

          <div>
            <h3>⭐</h3>
            <p>Quality Taste</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;