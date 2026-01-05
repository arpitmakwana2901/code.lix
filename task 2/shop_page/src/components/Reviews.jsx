import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './Reviews.css';

const Reviews = () => {
  const [activeTab, setActiveTab] = useState('reviews');
  const [currentReview, setCurrentReview] = useState(0);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const reviews = [
    {
      name: 'Riya M.',
      text: "I've always been sensitive to synthetic pads, but with Amara's organic cotton, I had zero irritation. Truly the best choice I've made for my health!",
      rating: 5
    },
    {
      name: 'Ayesha M.',
      text: "It feels amazing knowing I'm using a product that's not only safe for me but also kind to the environment. Comfort + sustainability = perfect!",
      rating: 5
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="reviews">
      <div className="reviews__container">
        
        {/* Tabs */}
        <div className="reviews__tabs">
          <button
            className={`reviews__tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
          <button
            className={`reviews__tab ${activeTab === 'faqs' ? 'active' : ''}`}
            onClick={() => setActiveTab('faqs')}
          >
            FAQs
          </button>
        </div>

        {/* Content */}
        <div className="reviews__content">
          
          {/* Reviews Display */}
          <div className="reviews__display">
            <div className="reviews__cards">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className={`reviews__card ${index === currentReview ? 'active' : ''}`}
                  style={{
                    transform: `translateX(${(index - currentReview) * 110}%)`,
                    opacity: index === currentReview || index === currentReview + 1 ? 1 : 0
                  }}
                >
                  <div className="reviews__card-avatar"></div>
                  <h3 className="reviews__card-name">{review.name}</h3>
                  <p className="reviews__card-text">{review.text}</p>
                  <div className="reviews__card-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < review.rating ? '#0F2137' : 'none'}
                        stroke="#0F2137"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="reviews__navigation">
              <button onClick={prevReview} className="reviews__nav-btn">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextReview} className="reviews__nav-btn">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Review Form */}
          <div className="reviews__form">
            <h2 className="reviews__form-title">
              Loved Our Product ❤️ ? Review It!
            </h2>
            
            <textarea
              className="reviews__form-textarea"
              placeholder="Enter your opinion"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />

            <div className="reviews__form-rating">
              <label className="reviews__form-label">Rating</label>
              <div className="reviews__form-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={24}
                    className="reviews__form-star"
                    fill={star <= rating ? '#0F2137' : 'none'}
                    stroke="#0F2137"
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>

            <button className="reviews__form-submit">
              Enter Review
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Reviews;
