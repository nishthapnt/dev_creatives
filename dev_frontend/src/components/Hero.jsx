export default function Hero() {
  return (
    <section className="min-h-screen bg-transparent text-white flex items-center justify-center px-6">
      <div className="text-center max-w-4xl">
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Official Samsung Store & Authorized Service Center
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-gray-300 mb-10">
          Shop genuine Samsung smartphones, smart devices, and accessories — 
          along with a curated range of top tech brands. Enjoy expert-certified 
          repairs and trusted after-sales support.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300">
            Explore Products
          </button>

          <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition duration-300">
            Visit Store
          </button>
        </div>

      </div>
    </section>
  );
}
