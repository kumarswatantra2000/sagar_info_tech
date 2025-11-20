import React from "react";
import { FaLaptopCode, FaUsersCog, FaTools, FaClipboardCheck } from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import { BsCloudCheck } from "react-icons/bs";

const Specialization = () => {
  const services = [
    {
      icon: <FaLaptopCode className="text-5xl text-orange-500 mb-4" />,
      title: "Developing Software + Customization",
      desc: "Whether you are a startup or an enterprise, we can build software for you with your existing requirement and solve a wide range of problems that drive sales success through innovative technology solutions."
    },
    {
      icon: <FaTools className="text-5xl text-orange-500 mb-4" />,
      title: "Managing & Maintaining",
      desc: "We help you keep your software applications and infrastructure running efficiently, addressing changing business needs with proactive safety and performance optimization strategies."
    },
    {
      icon: <BsCloudCheck className="text-5xl text-orange-500 mb-4" />,
      title: "Software and SaaS Products",
      desc: "We offer end-to-end software development, design, and engineering services. Our goal is to deliver high-quality SaaS products that align with your business strategy."
    },
    {
      icon: <FaUsersCog className="text-5xl text-orange-500 mb-4" />,
      title: "Dedicated Team",
      desc: "We provide a dedicated software developer team for your project development to help you achieve the best possible results using the latest industry standards and tools."
    },
    {
      icon: <FaClipboardCheck className="text-5xl text-orange-500 mb-4" />,
      title: "Quality Assurance & Testing",
      desc: "Our expert QA team provides manual and automated testing, performance and security testing, ensuring top-notch product quality and reliability."
    },
    {
      icon: <MdOutlineDesignServices className="text-5xl text-orange-500 mb-4" />,
      title: "Migration & Modernization Services",
      desc: "We modernize your business with the right tools, technology, and services, helping transform your operations into a team of modern professionals."
    }
  ];

  return (
    <section className="bg-white text-black py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Specialization
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col items-start text-center md:text-left border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition duration-300"
          >
            <div className="flex justify-center w-full md:justify-start">
              {service.icon}
            </div>
            <h3 className="text-lg font-bold mt-4 mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Specialization;
