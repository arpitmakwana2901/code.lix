import React from "react";
import Navbar from "./components/Navbar";
import Story from "./components/Story";
import Purpose from "./components/Purpose";
import Comparison from "./components/Comparison";
import Partner from "./components/Partner";
import HealthBenefits from "./components/HealthBenefits";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-amara-cream text-amara-navy font-sans">
      <Navbar />
      <Story />
      <Purpose />
      <Comparison />
      <Partner />
      <HealthBenefits />
      <Footer />
    </div>
  );
};

export default App;
