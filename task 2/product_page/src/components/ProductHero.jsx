import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import mainImage from '../assets/product-main.jpg';
import thumb1 from '../assets/thumb-1.jpg';
import thumb2 from '../assets/thumb-2.jpg';
import thumb3 from '../assets/thumb-3.jpg';
import thumb4 from '../assets/thumb-4.jpg';
import thumb5 from '../assets/thumb-5.jpg';
import './ProductHero.css';

const ProductHero = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('XL');
  const [isDescOpen, setIsDescOpen] = useState(true);

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const thumbnails = [thumb1, thumb2, thumb3, thumb4, thumb5];

  return (
    <section className="product-hero">
      <div className="product-hero__container">
        
        {/* Left Column - Images */}
        <div className="product-hero__gallery">
          {/* Thumbnails */}
          <div className="product-hero__thumbnails">
            {thumbnails.map((thumb, i) => (
              <div 
                key={i} 
                className={`product-hero__thumb ${i === 0 ? 'active' : ''}`}
              >
                 <img src={thumb} alt={`Thumbnail ${i + 1}`} />
              </div>
            ))}
          </div>
          
          {/* Main Image */}
          <div className="product-hero__main-image">
             <img src={mainImage} alt="Ultra-safe Sanitary Pads" />
          </div>
        </div>

        {/* Right Column - Product Details */}
        <div className="product-hero__details">
            
            <div className="product-hero__header">
                <h1 className="product-hero__title">Organic Cotton Pads</h1>
                <p className="product-hero__description">
                    Experience ultimate comfort with our 100% organic cotton pads. 
                    Designed for medium flow days, these pads provide reliable protection without compromising on comfort or sustainability.
                </p>
                <div className="product-hero__price">
                    ₹199/-
                </div>
            </div>

            {/* Accordion */}
            <div className="product-hero__accordion">
                <button 
                    onClick={() => setIsDescOpen(!isDescOpen)}
                    className="product-hero__accordion-btn"
                >
                    <span>Product Description</span>
                    <Plus className={`product-hero__accordion-icon ${isDescOpen ? 'open' : ''}`} size={16} />
                </button>
                <div className={`product-hero__accordion-content ${isDescOpen ? 'open' : ''}`}>
                    <div className="product-hero__accordion-text">
                        Made with premium organic cotton, these pads are free from harmful chemicals and fragrances. 
                        Ultra-thin yet highly absorbent design ensures you stay dry and comfortable all day long.
                    </div>
                </div>
            </div>

            {/* Size Selector */}
            <div className="product-hero__size-selector">
                 <span className="product-hero__size-label">Pad Size:</span>
                 <div className="product-hero__sizes">
                    {['XL', 'XXL'].map(size => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`product-hero__size-btn ${selectedSize === size ? 'active' : ''}`}
                        >
                            {size}
                        </button>
                    ))}
                 </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="product-hero__actions">
                <div className="product-hero__quantity">
                    <button onClick={decrementQuantity} className="product-hero__qty-btn">
                        <Minus size={16} />
                    </button>
                    <span className="product-hero__qty-value">{quantity}</span>
                    <button onClick={incrementQuantity} className="product-hero__qty-btn">
                        <Plus size={16} />
                    </button>
                </div>
                
                <button className="product-hero__add-btn">
                    Add to Cart
                </button>
            </div>

        </div>
      </div>
    </section>
  );
};

export default ProductHero;
