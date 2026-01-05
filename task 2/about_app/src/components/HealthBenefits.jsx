import React from "react";
import { ShieldCheck } from "lucide-react";
import "./HealthBenefits.css";

const HealthBenefits = () => {
  const benefits = [
    {
      id: 1,
      text: "Reduced Irritation and Allergic Reactions",
    },
    {
      id: 2,
      text: "No Exposure to Harmful Chemicals",
    },
    {
      id: 3,
      text: "Better Breathability",
    },
    {
      id: 4,
      text: "Reduced Risk of TSS",
    },
  ];

  return (
    <section className="health-benefits">
      <div className="health-benefits__container">
        <h2 className="health-benefits__title">
          Health Benefits of Switching to Organic
        </h2>

        <div className="health-benefits__grid">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="health-benefits__card">
              <div className="health-benefits__icon-wrapper">
                <ShieldCheck className="health-benefits__icon" strokeWidth={1.5} />
              </div>
              <p className="health-benefits__text">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthBenefits;
