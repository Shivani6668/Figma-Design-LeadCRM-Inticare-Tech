import React from "react";
import Navbar from "./Section/Hero/Navbar";
import Hero from "./Section/Hero/Hero";
import Features from "./Section/Hero/Features";
import Comparison from "./Section/Comparison";
import HowItWorks from "./Section/HowItWorks";
import LeadCRMIntegration from "./Section/LeadCRMIntegration";
import Footer from "./Section/Footer";  
import LeadCRMSection from "./Section/LeadCRMSection";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Comparison/>
      <HowItWorks/>
    <LeadCRMIntegration/>
    <LeadCRMSection/>
    <Footer/>
    </>
  );
}

export default App;
