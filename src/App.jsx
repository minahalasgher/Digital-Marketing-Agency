import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Status from "./components/Status"
import Service from "./components/Service"
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Piricing from "./components/Pircing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <Status/>
      <Service/>
      <Portfolio/>
      <Testimonials/>
      <Piricing/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;