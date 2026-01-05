import React from "react";
import Navbar from "./components/Navbar";
import Checkout from "./components/Checkout";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Checkout />
      </main>
    </div>
  );
}

export default App;
