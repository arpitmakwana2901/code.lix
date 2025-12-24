import React from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import Community1 from '../assets/community-1.jpg';
import Community2 from '../assets/community-2.jpg';
import Community3 from '../assets/community-3.jpg';
import './Community.css';

const posts = [
  {
    id: 1,
    image: Community1,
    alt: "Amara organic pads holding box"
  },
  {
    id: 2,
    image: Community2,
    alt: "Amara packets with flowers"
  },
  {
    id: 3,
    image: Community3,
    alt: "Group of women with Amara text"
  }
];

const Community = () => {
  return (
    <section className="community">
      <div className="community__header">
        <h2 className="community__title">Join The Community</h2>
        <p className="community__subtitle">Follow us on instagram @amarapads</p>
      </div>

      <div className="community__grid">
        {posts.map((post) => (
          <div key={post.id} className="insta-card">
            {/* Card Header */}
            <div className="insta-card__header">
              <div className="insta-card__profile">
                <div className="insta-card__avatar">
                  <span>Ā</span> {/* Simple text logo representation */}
                </div>
                <span className="insta-card__username">amarapads</span>
              </div>
              <MoreHorizontal className="insta-card__more" size={20} />
            </div>

            {/* Card Image */}
            <div className="insta-card__image-container">
              <img src={post.image} alt={post.alt} className="insta-card__image" />
            </div>

            {/* Card Footer Actions */}
            <div className="insta-card__footer">
              <div className="insta-card__actions-left">
                <Heart size={24} strokeWidth={1.5} className="insta-card__icon text-red-500 fill-current" />
                <MessageCircle size={24} strokeWidth={1.5} className="insta-card__icon" />
                <Send size={24} strokeWidth={1.5} className="insta-card__icon" />
              </div>
              <Bookmark size={24} strokeWidth={1.5} className="insta-card__icon" />
            </div>
            
            {/* Card Caption Area */}
            <div className="insta-card__caption-area">
               <span className="insta-card__username-small">amarapads</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Community;
