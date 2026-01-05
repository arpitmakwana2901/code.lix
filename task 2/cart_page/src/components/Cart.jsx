import React, { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import './Cart.css';
import productImg from '../assets/checkout-product.jpg';

const Cart = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'Organic cotton pads',
      price: 750.0,
      quantity: 3,
      image: productImg
    },
    {
      id: 2,
      name: 'Organic cotton pads',
      price: 750.0,
      quantity: 3,
      image: productImg
    }
  ]);

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Left Side: Order List */}
        <div className="order-section">
          <h2 className="section-title">Your Order</h2>
          <div className="order-items">
            {items.map((item) => (
              <div key={item.id} className="order-item">
                <div className="item-details">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <h3 className="item-name">{item.name}</h3>
                </div>
                
                <div className="item-controls">
                  <div className="quantity-selector">
                    <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                  </div>
                  
                  <div className="item-price-delete">
                    <span className="item-price">₹{item.price.toFixed(2)}</span>
                    <button className="delete-btn" onClick={() => removeItem(item.id)}>
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Divider */}
        <div className="vertical-divider"></div>

        {/* Right Side: Instructions and Checkout */}
        <div className="checkout-section">
          <h2 className="section-title">Instruction</h2>
          <div className="instruction-box">
            <textarea placeholder="Write something..." className="instruction-input"></textarea>
          </div>
          
          <div className="total-row">
            <span className="total-label">Total</span>
            <span className="total-amount">Rs: {total}/-</span>
          </div>
          
          <button className="checkout-btn">Check out</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
