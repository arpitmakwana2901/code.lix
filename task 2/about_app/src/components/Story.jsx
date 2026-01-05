import React from "react";
import "./Story.css";
import ishaImage from "../assets/isha-qureshi.jpg";

const Story = () => {
  return (
    <section className="story">
      <div className="story__container">
        {/* Left Side - Image */}
        <div className="story__image-wrapper">
          <img src={ishaImage} alt="Isha Qureshi" className="story__image" />
        </div>

        {/* Right Side - Content */}
        <div className="story__content">
          <h2 className="story__title">The Story of Amara</h2>
          <div className="story__text">
            <p>
              Amara was born out of a simple question—"Why should women have to
              choose between comfort and health during their periods?
            </p>
            <p>
              Our founder saw how most products in the market were filled with
              chemicals, plastics, and synthetic materials that not only caused
              discomfort but also harmed the planet.
            </p>
            <p>
              With a vision to change this, Amara was created as a brand that
              combines care, sustainability, and innovation. What started as a
              small idea soon turned into a mission: to make period care safer,
              healthier, and eco-friendly for every woman.
            </p>
            <p>
              Today, Amara is more than a product—it's a promise. A promise to
              put your well-being first, while also caring for the world we live
              in.
            </p>
          </div>
          <p className="story__signature">-Isha Qureshi</p>
        </div>
      </div>
    </section>
  );
};

export default Story;
