export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
{/* Navbar */}
<nav className="fixed top-0 left-0 w-full bg-black bg-opacity-80 backdrop-blur-md z-50 shadow-md">
  <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
    <h1 className="text-xl font-bold text-orange-500">
      Sri Lakshmi Crackers
    </h1>

    <div className="hidden md:flex gap-6 text-gray-300">
      <a href="#" className="hover:text-orange-400">Home</a>
      <a href="/products" className="hover:text-orange-400">Products</a>
      <a href="/contact" className="hover:text-orange-400">Contact</a>
    </div>
  </div>
</nav>
      <section className="flex flex-col justify-center items-center text-center px-4 py-20 bg-gradient-to-b from-black to-gray-900">
        
        <h1 className="text-4xl md:text-6xl font-bold text-orange-500 mb-4">
          Sri Lakshmi Crackers
        </h1>

        <p className="text-lg md:text-2xl mb-6 text-gray-300">
          Premium Quality Crackers at Best Price
        </p>

        <div className="flex gap-4 flex-col md:flex-row">
          <a 
            href="https://wa.me/919999999999" 
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg text-lg font-semibold transition"
          >
            Order on WhatsApp
          </a>

          <a 
            href="/products" 
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg text-lg font-semibold transition"
          >
            View Products
          </a>
        </div>

      </section>
      {/* Why Choose Us Section */}
      <section className="bg-gray-900 py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-400 mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Safe Products</h3>
            <p className="text-gray-400">All crackers meet safety standards.</p>
          </div>

          <div className="bg-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Best Price</h3>
            <p className="text-gray-400">Affordable festival offers available.</p>
          </div>

          <div className="bg-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
            <p className="text-gray-400">Premium quality guaranteed.</p>
          </div>

          <div className="bg-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-400">Quick and reliable service.</p>
          </div>

        </div>
      </section>
            {/* Featured Products Section */}
      <section className="bg-black py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-400 mb-10">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Flower Pots</h3>
            <p className="text-gray-400 mb-4">Colorful sparkling crackers.</p>
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
              Enquire Now
            </button>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Rockets</h3>
            <p className="text-gray-400 mb-4">Sky high fireworks fun.</p>
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
              Enquire Now
            </button>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Gift Boxes</h3>
            <p className="text-gray-400 mb-4">Festival combo packs available.</p>
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
              Enquire Now
            </button>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Kids Crackers</h3>
            <p className="text-gray-400 mb-4">Safe and fun crackers for kids.</p>
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
              Enquire Now
            </button>
          </div>

        </div>
      </section>
      {/* WhatsApp Floating Button */}
<a
  href="https://wa.me/919999999999"
  target="_blank"
  className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-lg text-lg font-semibold transition z-50"
>
  WhatsApp
</a>
    </main>
  );
}