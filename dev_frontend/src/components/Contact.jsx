export default function Contact() {
  return (
    <section className="bg-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* LEFT SIDE - Location */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Find Our Store</h2>
          <p className="text-gray-600 mb-6">
            Visit our official Samsung store for genuine products and certified
            service support.
          </p>

          {/* Map Card */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* iframe  */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3481.872460330748!2d79.52880947496605!3d29.22730575682433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a09bd5025c01bb%3A0xedc5989979a5ca84!2sDeV%20CREATIVES!5e0!3m2!1sen!2sin!4v1770799674509!5m2!1sen!2sin"
              className="w-full h-64"
              allowFullScreen=""
              loading="lazy"
            ></iframe>

            <div className="p-6 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">Dev Creatives</h3>
                <p className="text-gray-600 text-sm">
                  Thandi Sadak, Subhash Nagar, Haldwani, Uttarakhand 263139
                </p>
                <p className="text-gray-500 text-sm">
                  Open Mon–Sat: 9:00 AM – 7:00 PM
                </p>
              </div>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=29.22743215646521, 79.53140585330121"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-black px-4 py-2 rounded-lg hover:bg-black hover:text-white transition"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Contact Form */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Send Us a Message</h2>
          <p className="text-gray-600 mb-6">
            Fill out the form and our team will get back to you shortly.
          </p>

          <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="Enter your phone number"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
              Send Message
            </button>

            <p className="text-center text-sm text-gray-500">
              Or call us directly at +91 XXXXX XXXXX
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
