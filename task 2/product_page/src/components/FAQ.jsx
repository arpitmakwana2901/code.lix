import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Are these pads suitable for sensitive skin?',
      answer: 'Yes, our pads are made with 100% organic cotton which is ideal for sensitive skin. They are free from chemicals, fragrances, and synthetic materials that can cause irritation.'
    },
    {
      question: 'How absorbent are these pads?',
      answer: 'Our pads are designed with multiple layers of organic cotton to provide excellent absorption for medium to heavy flow days while keeping you dry and comfortable.'
    },
    {
      question: 'Are these pads biodegradable?',
      answer: 'Yes, our pads are 100% biodegradable and eco-friendly. They break down naturally without harming the environment, unlike conventional pads that contain plastic.'
    },
    {
      question: 'Do you ship internationally?',
      answer: 'Currently, we ship across India. We are working on expanding our shipping to international locations. Please check back soon for updates.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq">
      <div className="faq__container">
        <p className="faq__label">TRUSTED BY</p>
        <h2 className="faq__title">Frequently Asked Questions</h2>
        
        <div className="faq__list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq__item">
              <button
                className="faq__question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <X size={20} className="faq__icon" />
                ) : (
                  <Plus size={20} className="faq__icon" />
                )}
              </button>
              <div className={`faq__answer ${openIndex === index ? 'open' : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
