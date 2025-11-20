import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Top Section */}
        <div className="text-center mb-6">
          <p className="text-sm leading-relaxed">
            IT company offering a suite of software & mobile application development
            services across various industry verticals. We facilitate the development of
            an innovation culture. With our breakthrough solutions, businesses can
            challenge the limits and gain a competitive advantage.
          </p>
        </div>

        {/* ISO & GST Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 text-center md:text-left">
          <div className="flex items-center space-x-3 mb-3 md:mb-0">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOCakRjmOIod_QQDlX20xHD-YNNXHHuo8vnw&s" alt="ISO" className="w-10" />
            <p className="font-semibold text-blue-700">ISO/IEC 27001:2022</p>
          </div>
          <p className="font-medium">GST No. <span className="text-gray-900">09AAMCS9211J1ZW</span></p>
          <div className="flex space-x-3 mt-3 md:mt-0">
            <button className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-lg shadow font-semibold">
              Make Payment
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg">
              Quick Contact →
            </button>
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg">
              Schedule a Call →
            </button>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-5 border-t pt-4 text-sm text-gray-600">
          {[
            "About Us",
            "Products",
            "Services",
            "Sitemap",
            "Feedback",
            "Portfolio",
            "Terms of Use",
            "Privacy Policy",
            "Data Security",
            "Certificate",
            "Refund & Cancellation Policies",
            "Company PoSH Policy",
          ].map((link) => (
            <a key={link} href="#" className="hover:text-orange-600">
              {link}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex justify-center space-x-4 mt-6">
          <a href="#"><FaFacebookF className="text-gray-600 hover:text-blue-600" /></a>
          <a href="#"><FaTwitter className="text-gray-600 hover:text-sky-500" /></a>
          <a href="#"><FaLinkedinIn className="text-gray-600 hover:text-blue-700" /></a>
          <a href="#"><FaYoutube className="text-gray-600 hover:text-red-600" /></a>
          <a href="#"><FaInstagram className="text-gray-600 hover:text-pink-500" /></a>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-500 mt-4 border-t pt-2">
          © Copyright 2025 <span className="font-semibold text-gray-700">Sagar Informatics Pvt. Ltd. (SIPL)</span>. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

