import React, { useState } from "react";
import "../HeroSection.css";

const HeroSection = () => {
  const [cards, setCards] = useState([
    {
      tag: "Entrepreneurship",
      title: "How to build a startup from scratch",
      date: "May 23, 2024",
    },
    {
      tag: "Tech",
      title: "Mastering the art of pitching your business idea",
      date: "May 18, 2024",
    },
    {
      tag: "Creator",
      title: "The power of networking for entrepreneurs",
      date: "April 25, 2024",
    },
    {
      tag: "Entrepreneurship",
      title: "Turning your passion into a full-time career",
      date: "April 2, 2024",
    },
    {
      tag: "Tech",
      title: "Creating content that resonates with your audience",
      date: "March 18, 2024",
    },
    {
      tag: "Creator",
      title: "The latest tech trends every creator should know",
      date: "April 25, 2024",
    },
  ]);

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="cards-grid">
          {cards.map((card, index) => (
            <article className="card" key={index}>
              <div className={`card-image card-image-${index + 1}`} />
              <div className="card-body">
                <span className="card-tag">{card.tag}</span>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-date">{card.date}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="load-more-btn">
          <button className="">
            Load more <span>+</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
