import React from "react";
import "./Partner.css";
import partnerImage from "../assets/partner-image.jpg";

const Partner = () => {
  return (
    <section className="partner">
      <div className="partner__container">
        {/* Left Side - Image */}
        <div className="partner__image-wrapper">
          <div className="partner__image-container">
            <img
              src={partnerImage}
              alt="Partner with Amara"
              className="partner__image"
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="partner__content">
          <h2 className="partner__title">
            Partner with Amara, <br />
            Grow with Us
          </h2>
          <p className="partner__text">
            Join hands with Amara and bring sustainable care to every doorstep.
          </p>
          <button className="partner__btn">Contact us</button>
        </div>
      </div>
    </section>
  );
};

export default Partner;
