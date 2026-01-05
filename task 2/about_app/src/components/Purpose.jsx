import React from "react";
import "./Purpose.css";

const Purpose = () => {
  return (
    <section className="purpose">
      <div className="purpose__container">
        <h2 className="purpose__title">Our Purpose & Promise</h2>
        
        <div className="purpose__cards">
          {/* Mission Card */}
          <div className="purpose__card">
            <div className="purpose__dot"></div>
            <h3 className="purpose__card-title">Our Mission</h3>
            <p className="purpose__card-text">
              To provide women with safe, sustainable, and eco-friendly period
              care that prioritizes comfort and health, while reducing the
              environmental impact of traditional products.
            </p>
          </div>

          {/* Vision Card */}
          <div className="purpose__card">
            <div className="purpose__dot"></div>
            <h3 className="purpose__card-title">Our Vision</h3>
            <p className="purpose__card-text">
              To create a world where every woman feels empowered and cared for,
              and where period care is not just a necessity, but a step toward a
              healthier planet and a more conscious lifestyle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Purpose;
