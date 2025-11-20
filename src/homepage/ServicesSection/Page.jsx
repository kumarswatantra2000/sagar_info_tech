import React from 'react';

const services = [
  {
    title: 'Software Development',
    image: 'https://marketplace.canva.com/EAFzGa8kk30/3/0/1600w/canva-blue-and-black-modern-gradient-software-development-technology-logo-lU0JB64VYys.jpg',
  },
  {
    title: 'Website Development',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbXmg99YFF76kacmRzDYVmlLWE374IWhYpQw&s',
  },
  {
    title: 'Mobile App Development',
    image: 'https://img.freepik.com/free-vector/app-development-banner_33099-1720.jpg',
  },
  {
    title: 'Search Engine Optimization',
    image: 'https://i.pinimg.com/736x/9e/30/c5/9e30c5cc8bc91496277038e875ea8ad5.jpg',
  },
];

const ServicesSection = () => {
  return (
    <section className="py-16 bg-white text-center">
      <p className="text-orange-500 font-semibold text-sm">Our Services</p>
      <h2 className="text-3xl font-bold mt-2 mb-10">Specifically Designed to Meet your Needs</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-44 object-cover"
            />
            <div className="p-4">
              <h3 className="text-md font-semibold text-gray-800">{service.title}</h3>
              <div className="mt-4 text-blue-500 text-xl hover:text-blue-700 transition">
                <span>&#10140;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
