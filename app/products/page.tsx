export default function Products() {
  return (
    <main className="bg-black text-white min-h-screen px-6 py-20">

      <h1 className="text-4xl font-bold text-orange-500 text-center mb-12">
        Our Products
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-gray-900 p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-semibold mb-2">Flower Pots</h2>
          <p className="text-gray-400 mb-4">Bright and colorful fireworks.</p>
          <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
            Enquire Now
          </button>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-semibold mb-2">Rockets</h2>
          <p className="text-gray-400 mb-4">Sky high celebration crackers.</p>
          <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
            Enquire Now
          </button>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-semibold mb-2">Gift Boxes</h2>
          <p className="text-gray-400 mb-4">Special combo festival packs.</p>
          <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg">
            Enquire Now
          </button>
        </div>

      </div>

    </main>
  );
}