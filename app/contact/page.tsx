export default function Contact() {
  return (
    <main className="bg-black text-white min-h-screen px-6 py-20">

      <h1 className="text-4xl font-bold text-orange-500 text-center mb-10">
        Contact Us
      </h1>

      <div className="max-w-xl mx-auto bg-gray-900 p-8 rounded-xl shadow-lg text-center">

        <p className="text-lg mb-4">
          📞 Phone: 99999 99999
        </p>

        <p className="text-lg mb-4">
          📍 Address: Sivakasi, Tamil Nadu
        </p>

        <a
          href="https://wa.me/919999999999"
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg text-lg font-semibold inline-block mt-4"
        >
          Chat on WhatsApp
        </a>

      </div>

    </main>
  );
}