const products = [
  {
    title: "Courier Management Software",
    desc: "The courier management system facilitates smooth transitions for delivery services.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZa1icOxlB91g3ogfufwDyOf0iNdYVe9oqog&s",
    link: "#",
  },
  {
    title: "International Courier Management (ICMS)",
    desc: "ICMS is best used by companies offering a host of services to ship owners, characters & tracking internationally.",
    icon: "https://img.freepik.com/premium-vector/airplane-icon-flat-design-logo-air-icon-blue-background-with-clouds_873979-130.jpg",
    link: "#",
  },
  {
    title: "Logistics Management Software",
    desc: "The LMS provides end-to-end solutions for 3PLs, Freight Forwarders, and Network Service Providers.",
    icon: "https://shipsy.io/wp-content/uploads/2021/01/Blog-70-Option2.jpg",
    link: "#",
  },
  {
    title: "Transportation Management Software",
    desc: "TMS facilitates planning, execution, and optimization of physical moves for businesses.",
    icon: "https://4.imimg.com/data4/JD/OB/MY-11696630/transport-management-system-250x250.jpg",
    link: "#",
  },
];

const FeaturedProductAI = () => {
  return (
    <div className="w-full bg-white py-14">
      <div className="text-center mb-12">
        <p className="text-orange-500 font-semibold">Our Featured Products</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
          Tailor-made IT Solutions for Every Business
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {products.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gray-50 border border-dotted border-orange-400 flex items-center justify-center">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-10 h-10 object-contain"
                />
              </div>
            </div>

            <h3 className="font-semibold text-lg text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
            <a
              href={item.link}
              className="text-blue-600 text-sm font-medium hover:underline"
            >
              Read More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProductAI;
