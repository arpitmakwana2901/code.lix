import React from 'react';
import { Feather, ShieldCheck, Recycle } from 'lucide-react';
import './FeaturesGrid.css';

const features = [
  {
    icon: Feather,
    title: "Conscious Comfort",
    description: "Ultra-soft organic cotton that breathes with you, preventing irritation and ensuring comfort all day long."
  },
  {
    icon: ShieldCheck,
    title: "Safe & Toxin-Free",
    description: "No chemicals, no plastics, just pure protection. Dermatologically tested for sensitive skin."
  },
  {
    icon: Recycle,
    title: "Eco-Friendly Choice",
    description: "Biodegradable materials that are kind to the planet. Reduce your environmental footprint with every cycle."
  }
];

const FeaturesGrid = () => {
  return (
    <section className="features">
      <div className="features__grid">
        {features.map((feature, index) => (
          <div key={index} className="features__item">
            <div className="features__icon-wrapper">
              <feature.icon className="w-8 h-8" strokeWidth={1} />
            </div>
            <h3 className="features__title">{feature.title}</h3>
            <p className="features__description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesGrid;
