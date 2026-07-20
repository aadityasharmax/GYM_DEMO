import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Programs from "./components/Programs.jsx";
import Banner from "./components/Banner.jsx";
import Trainers from "./components/Trainers.jsx";
import Pricing from "./components/Pricing.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Bmi from "./components/Bmi.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Floaters from "./components/Floaters.jsx";
import useReveal from "./hooks/useReveal.js";

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Programs />
        <Banner />
        <Trainers />
        <Pricing />
        <Testimonials />
        <Bmi />
        <Contact />
        <Footer />
      </main>
      <Floaters />
    </>
  );
}
