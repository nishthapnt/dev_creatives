import { BrowserRouter, Routes, Route } from "react-router-dom";
import Categories from "./components/Categories";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Smartphones from "./components/Smartphones";


function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">

    {/* Background Video */}
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src="/video.mp4" type="video/mp4" />
    </video>

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/60"></div>

    {/* Content */}
    <div className="relative z-10">
      
    <BrowserRouter>
      <Navbar />
      <Routes>
        
        <Route path="/smartphones" element={<Smartphones />} />
      </Routes>
    </BrowserRouter>
     
      <Hero />
      
      <Categories/>
      <Contact/>
      <Footer/>
    </div>

  </div>
  );
}

export default App;
