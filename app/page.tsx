import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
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
<div className="pt-20"></div>
     <section className="relative flex items-center justify-center text-center min-h-screen pt-24 bg-gradient-to-r from-orange-600 via-red-600 to-yellow-500">

  <div className="bg-black bg-opacity-60 absolute inset-0"></div>

  <div className="relative z-10 px-6">
    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
      Sri Lakshmi Crackers 🎆
    </h1>

    <p className="text-lg md:text-2xl text-gray-200 mb-8">
      Premium Quality Crackers at Best Festival Prices
    </p>

    <div className="flex gap-4 justify-center flex-col md:flex-row">
      

      <a 
        href="/products" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-lg font-semibold transition"
      >
        View Products
      </a>
    </div>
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

    {/* Flower Pots */}
    <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden">
      <div className="h-56 overflow-hidden">
       <Image src="/images/flowerpots.jpg"
  alt="Flower Pots"
  width={400}
  height={300}
  className="w-full h-56 object-cover"
/>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">Flower Pots</h3>
        <p className="text-gray-400 mb-4">Colorful sparkling crackers.</p>
        <a
          href="https://wa.me/917904505254?text=Hi%20I%20want%20to%20enquire%20about%20Flower%20Pots%20crackers"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg inline-block"
        >
          Enquire Now
        </a>
      </div>
    </div>

    {/* Rockets */}
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-2">Rockets</h3>
      <p className="text-gray-400 mb-4">Sky high fireworks fun.</p>
    </div>

    {/* Gift Boxes */}
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-2">Gift Boxes</h3>
      <p className="text-gray-400 mb-4">Festival combo packs available.</p>
    </div>

    {/* Kids Crackers */}
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-2">Kids Crackers</h3>
      <p className="text-gray-400 mb-4">Safe and fun crackers for kids.</p>
    </div>

  </div>
</section>
      {/* Footer */}
<footer className="bg-gray-900 text-gray-300 py-10 px-6">
  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
    
    {/* Shop Info */}
    <div>
      <h3 className="text-xl font-bold text-orange-400 mb-4">
        Sri Lakshmi Crackers
      </h3>
      <p>Premium Quality Crackers for Every Festival 🎆</p>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-lg font-semibold text-orange-400 mb-4">
        Contact Us
      </h3>
      <p>📞 +91 99999 99999</p>
      <p>📍 Sivakasi, Tamil Nadu</p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold text-orange-400 mb-4">
        Quick Links
      </h3>
      <ul className="space-y-2">
        <li><a href="/" className="hover:text-orange-400">Home</a></li>
        <li><a href="/products" className="hover:text-orange-400">Products</a></li>
        <li><a href="/contact" className="hover:text-orange-400">Contact</a></li>
      </ul>
    </div>

  </div>

  <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
    © {new Date().getFullYear()} Sri Lakshmi Crackers. All Rights Reserved.
  </div>
</footer>
      {/* WhatsApp Floating Button */}
<a
  href="https://wa.me/919999999999"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition z-50"
>
  <FaWhatsapp size={28} />
</a>
    </main>
  );
}