import "./Contact.css";
    <section className="contact-section"id="contacte">
  <a href="#contact" className="nav-button">
  Order Now
</a>

</section>
function Contact() {
  return (
    <section className="contact-section"id="contacte">
      <div className="contact-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact Us</h2>
        <span>हमसे संपर्क करें और मिठास का आनंद लें!</span>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-box">
            <h3>📍 Our Location</h3>
            <p>Sardharsar, Churu, Rajasthan</p>
          </div>

          <div className="contact-box">
            <h3>📞 Phone Number</h3>
            <p>+91 9772692380</p>
          </div>

          <div className="contact-box">
            <h3>🕒 Opening Hours</h3>
            <p>Every Day: 8:00 AM – 10:00 PM</p>
          </div>
        </div>

        <div className="contact-form">
          <h3>Send Us a Message</h3>

          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message"></textarea>

            <button type="button">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;