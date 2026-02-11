export default function Footer() {
    return (
      <footer className="bg-black text-white px-6 py-16 ">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
  
          {/* Store Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 font-['Oxanium']">
              DEV CREATIVES
            </h3>
            <p className="text-gray-400 mb-4">
              Your trusted destination for genuine Samsung products,
              smart devices, and authorized service support.
            </p>
            <p className="text-gray-500 text-sm">
              Authorized Samsung Service Center
            </p>
          </div>
  
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#" className="hover:text-white transition">Smartphones</a></li>
              <li><a href="#" className="hover:text-white transition">Smart Devices</a></li>
              <li><a href="#" className="hover:text-white transition">Accessories</a></li>
              <li><a href="#" className="hover:text-white transition">Service Center</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
  
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">
              Contact Us
            </h4>
            <p className="text-gray-400 mb-2">
            Thandi Sadak, Subhash Nagar, Haldwani, Uttarakhand 263139
            </p>
            <p className="text-gray-400 mb-2">
            Tel: +91 XXXXX XXXXX
            </p>
            <p className="text-gray-400 mb-2">
              Open: Mon–Sat: 9:00 AM – 7:00 PM
            </p>
            <p className="text-gray-400">
              Email: support@storename.com
            </p>
          </div>
  
        </div>
  
        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
          © 2026 Dev Creatives. All rights reserved.
        </div>
      </footer>
    );
  }
  