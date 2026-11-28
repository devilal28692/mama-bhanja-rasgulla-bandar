import "./Sweets.css";

function Sweets() {
  return (
    <section className="sweets-section" id="sweets">
      <h2>Our Special Sweets</h2>

      <p className="sweets-subtitle">
        हमारी सबसे स्वादिष्ट और मशहूर मिठाइयाँ
      </p>

      <div className="sweets-container">

        <div className="sweet-card">
          <div className="sweet-image">
            <img src="/images/rasgulla.jpg" alt="Rasgulla" />
          </div>
          <h3>Rasgulla</h3>
          <p>Soft and juicy Bengali rasgulla.</p>
          <h4>₹120.00 / piece</h4>
          <button><a
  href="https://wa.me/+919272692380?text=I%20want%20to%20order%20Rasgulla"
  className="order-button"
  target="_blank"
>
  Order Now
</a></button>
        </div>

        <div className="sweet-card">
          <div className="sweet-image">
            <img src="/images/gulab-jamun.jpg" alt="Gulab Jamun" />
          </div>
          <h3>Gulab Jamun</h3>
          <p>Delicious and sweet gulab jamun.</p>
          <h4>₹150.00 / piece</h4>
          <button> <a
  href="https://wa.me/919272692380?text=I%20want%20to%20order%20Gulab%20Jamun"
  className="order-button"
  target="_blank"
  rel="noopener noreferrer"
>
  Order Now
</a>
          </button>
        </div>

        <div className="sweet-card">
          <div className="sweet-image">
            <img src="/images/kaju-katli.jpg" alt="Kaju Katli" />
          </div>
          <h3>Kaju Katli</h3>
          <p>Rich and premium kaju katli.</p>
          <h4>₹499.00 / piece</h4>
          <button><a
  href="https://wa.me/919272692380?text=I%20want%20to%20order%20Kaju%20Katli"
  className="order-button"
  target="_blank"
  rel="noopener noreferrer"
>
  Order Now
</a></button>
        </div>

        <div className="sweet-card">
          <div className="sweet-image">
            <img src="/images/laddu.jpg" alt="Motichoor Laddu" />
          </div>
          <h3>Motichoor Laddu</h3>
          <p>Fresh and tasty motichoor laddu.</p>
          <h4>₹350.00 / piece</h4>
          <button><a
  href="https://wa.me/919272692380?text=I%20want%20to%20order%20Motichoor%20Laddu"
  className="order-button"
  target="_blank"
  rel="noopener noreferrer"
>
  Order Now
</a></button>
        </div>

      </div>

      <div className="view-all-sweets">
       <a href="/all-sweets">View All Sweets</a>
      </div>

    </section>
  );
}

export default Sweets;