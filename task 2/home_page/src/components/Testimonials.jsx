import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Riya M.",
    text: "I've always been sensitive to synthetic pads, but with Amara's organic cotton, I had zero irritation. Truly the best choice I've made for my health."
  },
  {
    id: 2,
    name: "Ayesha M.",
    text: "It feels amazing knowing I'm using a product that's not only safe for me but also kind to the environment. Comfort + sustainability = perfect!"
  },
  {
    id: 3,
    name: "Sneha R.",
    text: "The quality is excellent, and I really appreciate the brand's commitment to sustainability. I feel cared for every cycle."
  },
  {
    id: 4,
    name: "Priya S.",
    text: "Amara pads are a game-changer! They're so soft and breathable, I finally feel comfortable throughout the day. Plus, I love that they're eco-friendly."
  },
  {
    id: 5,
    name: "Ananya K.",
    text: "I was skeptical at first, but the comfort is unmatched. No rashes, no discomfort, just pure care. Highly recommend to every woman."
  },
  {
    id: 6,
    name: "Meera T.",
    text: "Finally a brand that cares about our bodies and the planet. The packaging is beautiful and the pads feel incredibly natural."
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="testimonials__container">
        <h2 className="testimonials__title">Voices of Trust</h2>
        
        <div className="testimonials__scroll-wrapper">
          <div className="testimonials__track">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-card__dot"></div>
                <h3 className="testimonial-card__name">{testimonial.name}</h3>
                <p className="testimonial-card__text">"{testimonial.text}"</p>
                <div className="testimonial-card__rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#3e4c59" stroke="none" />
                  ))}
                </div>
                {/* Watermark 'A' */}
                <div className="testimonial-card__watermark">A</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
