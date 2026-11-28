
import "./Reviews.css";

function Reviews() {
  return (
    <section className="reviews-section">

      <h2>What Our Customers Say</h2>

      <p className="reviews-subtitle">
        Our customers love our delicious sweets and service.
      </p>

      <div className="reviews-container">

        <div className="review-card">
          <div className="review-stars">⭐⭐⭐⭐⭐</div>
          <p>
            "The taste of rasgulla is amazing. 
            Fresh sweets and excellent quality!"
          </p>
          <h3>Devilal Sihag</h3>
          <span>Happy Customer</span>
        </div>

        <div className="review-card">
          <div className="review-stars">⭐⭐⭐⭐⭐</div>
          <p>
            "Very delicious sweets. I really love 
            the traditional taste and quality."
          </p>
          <h3>Prita Shekhavat</h3>
          <span>Happy Customer</span>
        </div>

        <div className="review-card">
          <div className="review-stars">⭐⭐⭐⭐⭐</div>
          <p>
            "Best sweet shop! Their service is good 
            and sweets are always fresh."
          </p>
          <h3>Shadev Baniwal</h3>
          <span>Happy Customer</span>
        </div>

      </div>

    </section>
  );
}

export default Reviews;
