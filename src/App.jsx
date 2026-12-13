import React from "react";
import Homepage from "./Pages/Homepage";
import Transformation from "./Pages/Transformation";
import InstantQuotes from "./Pages/InstantQuotes";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Package from "./Pages/Package";
import Services from "./Components/Services";
import Testimonial from "./Pages/Testimonial";
import FloatingWhatsApp from "./Utils/FloatingWhatsApp";

const App = () => {
  return (
    <section>
      <Navbar />
      <Homepage />
      <Transformation />
      <Services />
      <Package />
      <Testimonial/>
      <InstantQuotes />
      <Footer />
      <FloatingWhatsApp />
    </section>
  );
};

export default App;
