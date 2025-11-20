import React from "react";

const techStacks = [
  {
    name: "HTML5",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Javascript",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Bootstrap",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: ".NET",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Microsoft_.NET_logo.svg",
  },
  {
    name: "Microsoft Server",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_SQL_Server_Logo.svg",
  },
  {
    name: "My SQL",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "React",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Python",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Jquery",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg",
  },
  {
    name: "C#",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  },
  {
    name: "Node JS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
];

const TechStack = () => {
  return (
    <section className="bg-white text-black py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center">
        Technology & Development Stacks
      </h2>
      <p className="text-center text-orange-500 mt-2 mb-10 font-medium">
        Our company delivers high-quality software using the latest technologies and platforms.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {techStacks.map((tech, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center border border-gray-200 rounded-lg p-6 bg-white shadow-sm hover:shadow-lg transition duration-300"
          >
            <img
              src={tech.img}
              alt={tech.name}
              className="w-16 h-16 object-contain mb-3"
            />
            <p className="font-semibold text-gray-800">{tech.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
