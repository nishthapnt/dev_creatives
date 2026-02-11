import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black/50 text-white px-8 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo / Store Name */}
        <a
          href="/"
          className="text-3xl font-bold tracking-wider hover:text-gray-300 transition font-['Oxanium'] "
        >
          DEV CREATIVES
        </a>

        {/* Navigation Links */}
        <div className="flex space-x-10 text-sm md:text-base">
          
          <Link to="/smartphones" className="hover:text-gray-400 transition">
          Smartphones
          </Link>

          <a href="#devices" className="hover:text-gray-400 transition">
            Smart Devices
          </a>

          <a href="#accessories" className="hover:text-gray-400 transition">
            Accessories
          </a>

          <a href="#about" className="hover:text-gray-400 transition">
            About Us
          </a>
        </div>

        {/* Visit Store Button */}
        <a
          href="#contact"
          className="border border-white px-4 py-2 rounded-lg font-bold hover:bg-white hover:text-black transition duration-300"
        >
          Visit Store
        </a>
      </div>
    </nav>
  );
}
