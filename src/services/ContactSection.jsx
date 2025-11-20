import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaFlagUsa, FaFlagUk } from "react-icons/fa";
import { GiIndiaGate } from "react-icons/gi";

const ContactSection = () => {
  return (
    <section className="bg-gradient-to-r from-[#0a043c] to-[#355c7d] text-white py-16 px-6 md:px-20">
      {/* Header Text */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          The Cost of Development is nothing, but the Cost of an Inexperienced Team is.
        </h2>
        <p className="text-gray-300 mb-6">
          Choose your Software Development Partner Today
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-md shadow-md transition duration-300">
          Contact us →
        </button>
      </div>

      {/* Office Locations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm bg-[#0a043c] p-8 rounded-2xl shadow-lg">
        {/* India Office */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <GiIndiaGate className="text-orange-400 text-xl" />
            <h3 className="font-semibold text-lg border-b border-gray-600 pb-1">
              Head Office
            </h3>
          </div>
          <p className="flex items-start gap-2 mt-2 text-gray-300">
            <FaMapMarkerAlt className="mt-1 text-orange-400" />
            306, Third Floor, Tower A1, Corporate Park, Sector 142, Noida, Uttar Pradesh – 201301
          </p>
          <p className="flex items-center gap-2 mt-2 text-gray-300">
            <FaPhoneAlt className="text-orange-400" />
            +0120-4382902
          </p>
          <p className="flex items-center gap-2 text-gray-300">
            <FaPhoneAlt className="text-orange-400" />
            +91-9311746788, +91-9311133772
          </p>
          <p className="flex items-center gap-2 mt-2 text-gray-300">
            <FaEnvelope className="text-orange-400" />
            info@sagarinfotech.com
          </p>
        </div>

        {/* USA Office */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FaFlagUsa className="text-orange-400 text-xl" />
            <h3 className="font-semibold text-lg border-b border-gray-600 pb-1">
              USA Office
            </h3>
          </div>
          <p className="flex items-start gap-2 mt-2 text-gray-300">
            <FaMapMarkerAlt className="mt-1 text-orange-400" />
            100 E Pine, St STE 110, Orlando FL 32801 USA.
          </p>
          <p className="flex items-center gap-2 mt-2 text-gray-300">
            <FaPhoneAlt className="text-orange-400" />
            +1 407 900 1265
          </p>
          <p className="flex items-center gap-2 mt-2 text-gray-300">
            <FaEnvelope className="text-orange-400" />
            info@sagarinfotech.com
          </p>
        </div>

        {/* UK Office */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FaFlagUk className="text-orange-400 text-xl" />
            <h3 className="font-semibold text-lg border-b border-gray-600 pb-1">
              UK Office
            </h3>
          </div>
          <p className="flex items-start gap-2 mt-2 text-gray-300">
            <FaMapMarkerAlt className="mt-1 text-orange-400" />
            Penstraze Business Center, Truro, Cornwall, TR4 8PN, United Kingdom.
          </p>
          <p className="flex items-center gap-2 mt-2 text-gray-300">
            <FaPhoneAlt className="text-orange-400" />
            +44 781 145 1024
          </p>
          <p className="flex items-center gap-2 mt-2 text-gray-300">
            <FaEnvelope className="text-orange-400" />
            info@sagarinfotech.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
