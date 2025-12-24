import React from "react";
import Navbar from "../components/Navbar";
import BlogHeader from "../components/BlogHeader";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";
import MiddleSection from "../components/MiddleSection";

const Home = () => {
  return (
    <>
      <Navbar />
      <BlogHeader />
      <HeroSection />
      <MiddleSection />
      <Footer />
    </>
  );
};

export default Home;
