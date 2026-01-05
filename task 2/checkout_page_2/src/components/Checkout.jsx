import React from "react";
import { Minus, Plus } from "lucide-react";
import "./Checkout.css";
import productImage from "../assets/checkout-product.jpg";

const Checkout = () => {
  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1 className="checkout-title">Check your order</h1>
        <hr className="checkout-divider-top" />

        <div className="checkout-layout">
          {/* Left Column */}
          <div className="checkout-main">
            <div className="summary-grid">
              {/* Contact Info */}
              <div className="summary-section">
                <div className="section-header">
                  <h2 className="section-title">Contact Info.</h2>
                  <a href="#" className="change-link">Change</a>
                </div>
                <div className="summary-content">
                  <p>+91 9429256548</p>
                </div>
              </div>

              {/* Billing Address */}
              <div className="summary-section">
                <div className="section-header">
                  <h2 className="section-title">Billing Address</h2>
                  <a href="#" className="change-link">Change</a>
                </div>
                <div className="summary-content">
                  <p>KUSHAL PATEL</p>
                  <p>12 A-301</p>
                  <p>380054, Ahmedabad</p>
                  <p>India</p>
                  <p>kushal.mungalpara@gmail.com</p>
                </div>
              </div>

              {/* Personal Information */}
              <div className="summary-section">
                <div className="section-header">
                  <h2 className="section-title">Personal Information</h2>
                  <a href="#" className="change-link">Change</a>
                </div>
                <div className="summary-content">
                  <p>KUSHAL PATEL</p>
                  <p>kushal.mungalpara@gmail.com</p>
                </div>
              </div>

              {/* Payment */}
              <div className="summary-section">
                <div className="section-header">
                  <h2 className="section-title">Payment</h2>
                  <a href="#" className="change-link">Change</a>
                </div>
                <div className="summary-content">
                  <p>Cash on Delivery</p>
                </div>
              </div>
            </div>

            {/* Extra Order Information */}
            <div className="extra-info-section">
              <h2 className="extra-info-title">Extra order information</h2>
              <p className="extra-info-subtitle">Do you have extra information for us we should know?</p>
              <textarea 
                className="message-textarea" 
                placeholder="Message"
              ></textarea>
            </div>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="checkout-sidebar">
            <h2 className="cart-title">Cart</h2>
            <hr className="cart-items-divider" />
            
            <div className="cart-items">
              {/* Item 1 */}
              <div className="cart-item">
                <div className="item-image-box">
                  <img src={productImage} alt="Organic cotton pads(XL)" className="item-img" />
                </div>
                <div className="item-details">
                  <div>
                    <h3 className="item-name">Organic cotton pads(XL)</h3>
                    <p className="item-price">Rs. 249.00</p>
                  </div>
                  <div className="quantity-controls">
                    <button className="qty-btn"><Minus size={14} strokeWidth={2.5} /></button>
                    <span className="qty-val">2</span>
                    <button className="qty-btn"><Plus size={14} strokeWidth={2.5} /></button>
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="cart-item">
                <div className="item-image-box">
                  <img src={productImage} alt="Organic cotton pads(XXL)" className="item-img" />
                </div>
                <div className="item-details">
                  <div>
                    <h3 className="item-name">Organic cotton pads(XXL)</h3>
                    <p className="item-price">Rs. 249.00</p>
                  </div>
                  <div className="quantity-controls">
                    <button className="qty-btn"><Minus size={14} strokeWidth={2.5} /></button>
                    <span className="qty-val">2</span>
                    <button className="qty-btn"><Plus size={14} strokeWidth={2.5} /></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="sidebar-footer">
              <hr className="footer-divider" />
              <div className="total-row">
                <span className="total-label">Total:</span>
                <span className="total-amount">Rs. 996.00</span>
              </div>
              <button className="checkout-btn-main">Check out</button>
              <div className="view-cart-wrap">
                <button className="view-cart-link-btn">View cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
