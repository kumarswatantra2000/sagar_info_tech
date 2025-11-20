import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const offices = [
  {
    country: 'India',
    title: 'Head Office',
    flag: '🇮🇳',
    address: `306, Third Floor, Tower A1,\nCorporate Park, Sector 142,\nNoida, Uttar Pradesh – 201 301`,
    phone: ['+91-9311746788', '+91-9311133772'],
    landline: '+0120-4382902',
    email: 'info@sagarinfotech.com',
  },
  {
    country: 'USA',
    title: 'USA Office',
    flag: '🇺🇸',
    address: `100 E Pine, St STE 110 Orlando\nFL 32801 USA.`,
    phone: ['+1 407 900 1265'],
    email: 'info@sagarinfotech.com',
  },
  {
    country: 'UK',
    title: 'UK Office',
    flag: '🇬🇧',
    address: `Penstraze Business Center, Truro, Cornwall,\nTR4 8PN, United Kingdom`,
    phone: ['+44 781 145 1024'],
    email: 'info@sagarinfotech.com',
  },
];

const OfficeLocations = () => {
  return (
    <section className="bg-[#0b0c2a] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-3 sm:grid-cols-1">
        {offices.map((office, index) => (
          <div key={index}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{office.flag}</span>
              <h3 className="text-lg font-semibold">{office.title}</h3>
            </div>
            <div className="border-t border-white/20 my-3"></div>
            <div className="space-y-2 text-sm text-gray-200">
              <p className="flex items-start gap-2 whitespace-pre-line">
                <FaMapMarkerAlt className="mt-1 text-lg text-white" />
                {office.address}
              </p>
              {office.landline && (
                <p className="flex items-center gap-2">
                  <FaPhoneAlt className="text-white" />
                  {office.landline}
                </p>
              )}
              {office.phone.map((num, i) => (
                <p key={i} className="flex items-center gap-2">
                  <FaPhoneAlt className="text-white" />
                  {num}
                </p>
              ))}
              <p className="flex items-center gap-2">
                <FaEnvelope className="text-white" />
                {office.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OfficeLocations;
