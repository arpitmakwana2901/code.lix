import React from 'react';
import { Truck, Leaf, ShieldCheck, Headphones } from 'lucide-react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: Truck,
      title: 'Fast & Reliable Delivery'
    },
    {
      icon: Leaf,
      title: '100% Organic & Safe'
    },
    {
      icon: ShieldCheck,
      title: 'Secure Payment'
    },
    {
      icon: Headphones,
      title: 'Customer Support'
    }
  ];

  return (
    <section className="features">
      <div className="features__container">
        {features.map((feature, index) => (
          <div key={index} className="features__item">
            <div className="features__icon">
              <feature.icon size={32} strokeWidth={1.5} />
            </div>
            <h3 className="features__title">{feature.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
