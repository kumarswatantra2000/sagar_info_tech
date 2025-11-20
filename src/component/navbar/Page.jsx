import { NavLink } from "react-router-dom";
import { useState } from "react";

 
const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900 relative">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9m_w9w3YEheZMhLmRAdim_rCHajcdfanaw&s"
            className="h-8"
            alt="Sagar Infotech Logo"
          />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Sagar Infotech
          </span>
        </NavLink>

        {/* Mobile menu toggle */}
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Nav links */}
        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
              <NavLink
                to="/"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/product"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Product
              </NavLink>
            </li>

            {/* 🔽 Services Dropdown (click to open) */}
            <li className="relative">
              <button
                onClick={toggleDropdown}
                className="flex items-center gap-1 py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0 focus:outline-none"
              >
                Services
                <svg
                  className={`w-3 h-3 ml-1 transition-transform duration-300 ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 10 6"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <ul className="absolute left-0 mt-2 w-72 bg-orange-500 text-white rounded-lg shadow-lg z-50">
                  <li>
                    <NavLink
                      to="/services/softwaredevelopments"
                      className="block px-4 py-2 hover:bg-orange-600"
                      onClick={() => setShowDropdown(false)}
                    >
                      💻 Software Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/websitedevelopment"
                      className="block px-4 py-2 hover:bg-orange-600"
                      onClick={() => setShowDropdown(false)}
                    >
                      🖥️ Website Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/mobile-app-development"
                      className="block px-4 py-2 hover:bg-orange-600"
                      onClick={() => setShowDropdown(false)}
                    >
                      📱 Mobile App Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/seo"
                      className="block px-4 py-2 hover:bg-orange-600"
                      onClick={() => setShowDropdown(false)}
                    >
                      🔍 Search Engine Optimization
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/multimedia-presentation"
                      className="block px-4 py-2 hover:bg-orange-600"
                      onClick={() => setShowDropdown(false)}
                    >
                      🎬 Multimedia Presentation
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/maintenance"
                      className="block px-4 py-2 hover:bg-orange-600"
                      onClick={() => setShowDropdown(false)}
                    >
                      🛠️ Website Maintenance Service
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <NavLink
                to="/clients"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Clients
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/portfolio"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Portfolio
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/careers"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Careers
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Contact
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/blog"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Blog
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/GetFreeDemo"
                className="block py-2 px-3 text-gray-900 md:hover:text-blue-700 md:p-0"
              >
                Get Free Demo
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



