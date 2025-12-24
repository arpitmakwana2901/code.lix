import React from 'react';
import PadPink from '../assets/pad-box-pink.png';
import PadDark from '../assets/pad-box-dark.png';
import './ProductShowcase.css';

const ProductShowcase = () => {
  return (
    <section className="product-showcase">
      <div className="product-showcase__header">
        <span className="product-showcase__tag">TRUSTED BY</span>
        <h2 className="product-showcase__title">Our Trusted Products</h2>
      </div>

      <div className="product-showcase__grid">
        {/* Product Card 1 */}
        <div className="product-card">
          <div className="product-card__image-container">
            <img src={PadPink} alt="Organic Cotton Pads (pink)" className="product-card__image" />
          </div>
          <div className="product-card__content">
            <h3 className="product-card__title">Organic Cotton Pads</h3>
            <p className="product-card__subtitle">With Disposable covers (XL+)</p>
          </div>
        </div>

        {/* Product Card 2 */}
        <div className="product-card">
          <div className="product-card__image-container">
            <img src={PadDark} alt="Organic Cotton Pads (dark)" className="product-card__image" />
          </div>
          <div className="product-card__content">
            <h3 className="product-card__title">Organic Cotton Pads</h3>
            <p className="product-card__subtitle">With Disposable covers (XXL+)</p>
          </div>
        </div>
      </div>

      <div className="product-showcase__footer">
        <button className="product-showcase__view-btn">
          VIEW PRODUCT
        </button>
      </div>
    </section>
  );
};

export default ProductShowcase;
