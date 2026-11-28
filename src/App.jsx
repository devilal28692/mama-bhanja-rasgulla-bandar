

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sweets from "./components/Sweets";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sweets />
      <WhyChooseUs />
      <Reviews />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

function AllSweets() {
  return (
    <>
      <Navbar />
      <Sweets />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-sweets" element={<AllSweets />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
