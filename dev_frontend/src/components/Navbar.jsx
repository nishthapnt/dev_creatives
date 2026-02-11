import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight - 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 py-4 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "bg-white text-black shadow-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold tracking-wider font-['Oxanium']"
        >
          DEV CREATIVES
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 text-sm md:text-base items-center">

          <Link to="/smartphones" className="hover:opacity-70 transition">
            Smartphones
          </Link>

          <a href="#devices" className="hover:opacity-70 transition">
            Smart Devices
          </a>

          <a href="#accessories" className="hover:opacity-70 transition">
            Accessories
          </a>

          <a href="#about" className="hover:opacity-70 transition">
            About Us
          </a>

          <a
            href="#contact"
            className={`px-4 py-2 rounded-lg font-bold border transition duration-300 ${
              scrolled
                ? "border-black hover:bg-black hover:text-white"
                : "border-white hover:bg-white hover:text-black"
            }`}
          >
            Visit Store
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-2xl transition-transform duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`${isOpen ? "rotate-90 inline-block" : "inline-block"}`}>
            ☰
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-6 px-4 py-4 text-lg">

          <Link to="/smartphones" onClick={() => setIsOpen(false)}>
            Smartphones
          </Link>

          <a href="#devices" onClick={() => setIsOpen(false)}>
            Smart Devices
          </a>

          <a href="#accessories" onClick={() => setIsOpen(false)}>
            Accessories
          </a>

          <a href="#about" onClick={() => setIsOpen(false)}>
            About Us
          </a>

          <a
            href="#contact"
            className={`px-4 py-2 rounded-lg font-bold text-center border ${
              scrolled
                ? "border-black"
                : "border-white"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Visit Store
          </a>
        </div>
      </div>
    </nav>
  );
}
