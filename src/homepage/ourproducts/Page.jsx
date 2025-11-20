const products = [
  { title: "Courier Management Software", icon: "📦" },
  { title: "Logistics Management Software", icon: "🚚" },
  { title: "Transportation Management Software", icon: "🚗" },
  { title: "Payroll Management Software", icon: "💸" },
  { title: "Ecommerce Delivery Management System", icon: "🛒" },
  { title: "Real Time POD", icon: "⏱️" },
  { title: "Assets Management Software", icon: "🏦" },
  { title: "International Courier Management (ICMS)", icon: "✈️" },
  { title: "Courier Tracking Website", icon: "🗺️" },
  { title: "Pickup Delivery Management System", icon: "📋" },
  { title: "Multi-channel Ecommerce Solution", icon: "🌐" },
  { title: "Quotation Management Software", icon: "📝" },
  { title: "Mail Room Management Software", icon: "📬" },
];

function Ourproducts() {
  return (
    <div className="flex flex-col md:flex-row bg-white p-8 rounded-lg shadow-md gap-10 justify-between items-center">
      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 min-w-[360px]">
        {products.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center p-4 bg-blue-50 rounded-md shadow-sm gap-4 hover:bg-blue-100 transition"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-medium text-gray-800">{item.title}</span>
          </div>
        ))}
      </div>
      {/* Promotion Area */}
      <div className="flex flex-col items-center flex-shrink-0 min-w-[340px]">
        <p className="text-indigo-700 font-semibold">22+ YEARS OF EXPERIENCE</p>
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 mt-2">
          Perfect Solution for Your Business
        </h2>
        <div className="flex flex-col items-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBRcfxXsi2c7iJAfJN_y7YA-5108WELBmZKA&s"
            alt="Software Screenshot"
            className="rounded-lg shadow-lg w-64 h-40 object-cover mb-4 mt-2"
          />

          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded transition mb-2">
            Request a Demo
          </button>
        </div>

        {/* Device mockup using a plain div, replace with image as needed */}
        {/* <div className="bg-gray-200 rounded-lg shadow-lg flex items-center justify-center w-64 h-40 mb-4 mt-2">
          <span className="text-gray-500">[Software Screenshot]</span>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded transition mb-2">
          Request a Demo
        </button> */}
        {/* WhatsApp icon. You can use react-icons or an actual image */}
        <div className="fixed bottom-10 right-10 bg-green-400 rounded-full p-3 shadow-lg cursor-pointer">
          <span className="text-white text-2xl">🟢</span>
        </div>
      </div>
    </div>
  );
}

export default Ourproducts;
