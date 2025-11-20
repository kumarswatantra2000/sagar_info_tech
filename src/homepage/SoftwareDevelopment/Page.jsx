import React from "react";

const stats = [
  {
    title: "Years of Excellence",
    value: "24+",
    desc: "Noteworthy software development experience for reliable IT solutions.",
    color: "bg-red-500",
  },
  {
    title: "Dedicated Experts",
    value: "80+",
    desc: "Success-driven & skilled software development team to level up your business.",
    color: "bg-orange-400",
  },
  {
    title: "Satisfied Clients",
    value: "5125+",
    desc: "Clients around the world trust us for high quality IT Services.",
    color: "bg-yellow-400",
  },
  {
    title: "Countries",
    value: "20+",
    desc: "Associated with several countries to support & serve our invaluable clients.",
    color: "bg-red-500",
  },
];

const SoftwareDevelopment = () => {
  return (
    <div className="w-full bg-white py-16 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug mb-6">
            Software Development <br /> Services for your Digital Success
          </h2>

          <p className="text-gray-700 mb-4">
            <strong>Sagar Informatics Private Limited (SIPL)</strong> is one of
            the leading <strong>Software Development Company In India</strong>.
            We engineer bespoke software tailored to your business needs by
            implementing the latest web and mobile technologies to deliver
            measurable results and apps.
          </p>

          <p className="text-gray-700 mb-4">
            With our wide range of software development services, we help
            startups and SMBs to build their dream software & apps that are
            tailored precisely to their business needs and requirements.
          </p>

          <p className="text-gray-700 mb-6">
            The proficiency of our team allows us to adapt, overcome, and solve
            complex technical and business challenges. This assists us in
            gaining enormous reliability, credibility, and reputation towards
            our clients.
          </p>

          <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-md flex items-center gap-2">
            About Us <span className="text-xl">→</span>
          </button>
        </div>

        {/* RIGHT CONTENT - STATS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <h4 className="text-red-500 font-semibold mb-2">
                {item.title}
              </h4>
              <p className="text-4xl font-bold text-gray-900 mb-2">
                {item.value}
              </p>
              <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
              <div className={`h-2 w-full rounded-b-lg ${item.color}`}></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SoftwareDevelopment;
