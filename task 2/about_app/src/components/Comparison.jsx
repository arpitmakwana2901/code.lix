import React from "react";
import "./Comparison.css";

const Comparison = () => {
  const comparisonData = [
    {
      feature: "Materials",
      amara: "100% Organic Cotton",
      conventional: "Synthetic Fibers, Plastics, Rayon",
    },
    {
      feature: "Chemical Processing",
      amara: "No Chlorine, No Harsh Chemicals",
      conventional: "Chemical Additives",
    },
    {
      feature: "Fragrances",
      amara: "None",
      conventional: "Artificial Fragrances",
    },
    {
      feature: "Breathability",
      amara: "Highly Breathable",
      conventional: "Limited Breathability",
    },
    {
      feature: "Biodegradability",
      amara: "Biodegradable",
      conventional: "50+ Years to Decompose",
    },
    {
      feature: "Environmental Impact",
      amara: "Low Impact",
      conventional: "High Impact",
    },
    {
      feature: "Skin Sensitivity",
      amara: "Hypoallergenic, Reduced Irritation",
      conventional: "Common Irritations & Reactions",
    },
  ];

  return (
    <section className="comparison">
      <div className="comparison__container">
        <h2 className="comparison__title">
          Organic vs. Conventional: The Comparison
        </h2>

        <div className="comparison__table-wrapper">
          <table className="comparison__table">
            <thead>
              <tr>
                <th className="comparison__header">Features</th>
                <th className="comparison__header comparison__header--amara">
                  AMĀRA organic Pads
                </th>
                <th className="comparison__header">Conventional Pads</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={index}>
                  <td className="comparison__cell comparison__feature">
                    {row.feature}
                  </td>
                  <td className="comparison__cell comparison__cell--amara">
                    {row.amara}
                  </td>
                  <td className="comparison__cell">{row.conventional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
