import React from "react";
import Navbar from "./components/Navbar";
import Checkout from "./components/Checkout";

import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-[#FDFDF3] text-[#0F2137] font-sans">
      <Navbar />
      <main>
        <Checkout />
      </main>
    </div>
  );
}

export default App;
