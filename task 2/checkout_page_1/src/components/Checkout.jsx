import React from "react";
import { Minus, Plus } from "lucide-react";
import "./Checkout.css";
import productImage from "../assets/checkout-product.jpg";

const Checkout = () => {
  return (
    <div className="checkout-container">
      <div className="checkout-layout">
        {/* Left Column - Forms */}
        <div className="checkout-main">
          {/* Personal Information */}
          <section>
            <h2 className="checkout-section-title">Personal Information</h2>
            <div className="form-grid">
              <div className="field-group">
                <label className="field-label">First name*</label>
                <input
                  type="text"
                  placeholder="First Name"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Last name*</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Email*</label>
                <input
                  type="email"
                  placeholder="Email"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Contact Number*</label>
                <input
                  type="tel"
                  placeholder="Contact Number"
                  className="field-input"
                />
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section>
            <h2 className="checkout-section-title">Shipping address</h2>
            <div className="form-grid">
              <div className="field-group">
                <label className="field-label">Building name*</label>
                <input
                  type="text"
                  placeholder="Building Name"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Block/flat/house No.*</label>
                <input
                  type="text"
                  placeholder="Enter ----"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Street Number*</label>
                <input
                  type="text"
                  placeholder="Street number"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Area*</label>
                <input
                  type="text"
                  placeholder="Area"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">Zipcode*</label>
                <input
                  type="text"
                  placeholder="Code"
                  className="field-input"
                />
              </div>
              <div className="field-group">
                <label className="field-label">City*</label>
                <input
                  type="text"
                  placeholder="City"
                  className="field-input"
                />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="checkout-section-title">Payment</h2>
            <div className="payment-options">
              <div className="payment-card">
                <div className="payment-flex">
                  <input type="radio" name="payment" id="razorpay" className="payment-radio" defaultChecked />
                  <div className="payment-content">
                    <div className="payment-header">
                      <label htmlFor="razorpay" className="payment-label">
                        <span className="razor-pay-logo">Razor Pay</span>
                      </label>
                      <span className="payment-price">₹ 996</span>
                    </div>
                    <p className="payment-desc">
                      With Razorpay you can make online payments in a reliable, secure and easy way. You can pay using the mobile banking app or the online banking environment of your own bank.
                    </p>
                  </div>
                </div>
              </div>
              <div className="payment-card secondary">
                <div className="payment-flex" style={{ alignItems: 'center' }}>
                  <input type="radio" name="payment" id="cod" className="payment-radio" />
                  <label htmlFor="cod" className="payment-label" style={{ flex: 1, opacity: 0.7 }}>Cash on Delivery</label>
                </div>
              </div>
            </div>
          </section>

          {/* Agreements */}
          <section className="agreements-section">
            <div className="checkbox-group">
              <input type="checkbox" id="privacy" className="checkout-checkbox" />
              <label htmlFor="privacy" className="checkbox-label">
                I've read the <span className="link-underline">privacy policy</span>.
              </label>
            </div>
            <div className="checkbox-group">
              <input type="checkbox" id="terms" className="checkout-checkbox" />
              <label htmlFor="terms" className="checkbox-label">
                I agree to the <span className="link-underline">general conditions</span>.
              </label>
            </div>
          </section>
        </div>

        {/* Vertical Divider */}
        <div className="vertical-divider"></div>

        {/* Right Column - Cart Summary */}
        <div className="checkout-sidebar">
          <div className="sticky-sidebar">
            <h2 className="cart-title">Cart</h2>
            <div className="cart-items">
              {/* Cart Items */}
              {[
                { name: "Organic cotton pads(XL)", price: 249.00, size: "XL" },
                { name: "Organic cotton pads(XXL)", price: 249.00, size: "XXL" }
              ].map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="item-image-wrapper">
                    <img 
                      src={productImage} 
                      alt={item.name}
                      className="item-img"
                    />
                  </div>
                  <div className="item-details">
                    <div className="item-info-top">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-price">Rs. {item.price.toFixed(2)}</p>
                    </div>
                    <div className="quantity-controls">
                      <button className="qty-btn" type="button">
                        <Minus size={14} />
                      </button>
                      <span className="qty-val">2</span>
                      <button className="qty-btn" type="button">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="cart-footer">
                <div className="total-row">
                  <span className="total-label">Total:</span>
                  <span className="total-amount">Rs. 996.00</span>
                </div>
                <button className="checkout-btn" type="button">
                  Check out
                </button>
                <div className="view-cart-link">
                  <button className="view-cart-btn" type="button">
                    View cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
