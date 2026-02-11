export default function Categories() {
    return (
      <section className="bg-white text-black py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
  
          {/* Section Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Explore Our Categories
          </h2>
  
          {/* Categories Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
  
            <div className="border border-black py-10 rounded-lg hover:bg-black hover:text-white transition duration-300 cursor-pointer">
              <h3 className="text-xl font-semibold">Smartphones</h3>
            </div>
  
            <div className="border border-black py-10 rounded-lg hover:bg-black hover:text-white transition duration-300 cursor-pointer">
              <h3 className="text-xl font-semibold">Smart Devices</h3>
            </div>
  
            <div className="border border-black py-10 rounded-lg hover:bg-black hover:text-white transition duration-300 cursor-pointer">
              <h3 className="text-xl font-semibold">Accessories & more</h3>
            </div>
  
            <div className="border border-black py-10 rounded-lg hover:bg-black hover:text-white transition duration-300 cursor-pointer">
              <h3 className="text-xl font-semibold">Service Center</h3>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  