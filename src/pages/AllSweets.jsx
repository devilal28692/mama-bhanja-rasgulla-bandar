
function AllSweets() {
  return (
    <div className="all-sweets-page">

      <h1>Our All Sweets</h1>

      <p>
        Explore our delicious and fresh Indian sweets.
      </p>

      <div className="all-sweets-container">

        <div className="all-sweet-card">
          <img src="/images/rasgulla.jpg" alt="Rasgulla" />
          <h3>Rasgulla</h3>
          <h4>₹120.00 / piece</h4>
        </div>

        <div className="all-sweet-card">
          <img src="/images/gulab-jamun.jpg" alt="Gulab Jamun" />
          <h3>Gulab Jamun</h3>
          <h4>₹150.00 / piece</h4>
        </div>

        <div className="all-sweet-card">
          <img src="/images/kaju-katli.jpg" alt="Kaju Katli" />
          <h3>Kaju Katli</h3>
          <h4>₹499.00 / piece</h4>
        </div>

        <div className="all-sweet-card">
          <img src="/images/laddu.jpg" alt="Motichoor Laddu" />
          <h3>Motichoor Laddu</h3>
          <h4>₹350.00 / piece</h4>
        </div>

      </div>
    </div>
  );
}

export default AllSweets;
