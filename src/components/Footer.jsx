import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>Mama Bhanja <span>Rasgulla Bandar</span></h2>
          <p>
            मिठास का नाम, खुशियों का काम।
            हर मिठाई में प्यार और स्वाद।
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">Sweets</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📍 Sardarshahar, Rajasthan-Mrdevilal</p>
          <p>📞 Contact Number +91 9772692380</p>
          <p>🕒 8 AM – 10 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Mama Bhanja Rasgulla Bandar. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;