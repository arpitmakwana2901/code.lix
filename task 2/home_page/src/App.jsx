import Navbar from './components/Navbar';
import Hero from './components/Hero';
import USPBar from './components/USPBar';
import ProductShowcase from './components/ProductShowcase';
// FeaturesGrid is now integrated into Banner
// import FeaturesGrid from './components/FeaturesGrid'; 
import Banner from './components/Banner';
import Partners from './components/Partners';
import Community from './components/Community';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-amara-cream text-amara-navy font-sans">
      <Navbar />
      <Hero />
      <USPBar />
      <ProductShowcase />
      <Banner />
      <Community />
      <Partners />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
