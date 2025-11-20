import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Jobopening() {
  const jobs = [
    {
      datePosted: "04-Oct-2025",
      designation: "SEO Executive",
      location: "Noida",
      closingDate: "30-Oct-2025",
      experience: "Fresher",
    },
    {
      datePosted: "03-Oct-2025",
      designation: "Business Development Manager",
      location: "Noida",
      closingDate: "30-Oct-2025",
      experience: "2 Year+",
    },
    {
      datePosted: "03-Oct-2025",
      designation: "Mobile Application Developer (Flutter/Android/iOS)",
      location: "Noida Sec 142",
      closingDate: "30-Oct-2025",
      experience: "Fresher only",
    },
    {
      datePosted: "04-Oct-2025",
      designation: "Digital Marketing Executive",
      location: "Noida Sec 142",
      closingDate: "08-Nov-2025",
      experience: "1 to 3 years",
    },
    {
      datePosted: "04-Oct-2025",
      designation: "Software Support & Implementation",
      location: "Noida Sec 142",
      closingDate: "31-Oct-2025",
      experience: "0-1 Year",
    },
    {
      datePosted: "04-Oct-2025",
      designation: ".Net Developer",
      location: "Noida Sec 142",
      closingDate: "31-Oct-2025",
      experience: "1-2 Year",
    },
  ];

  return (
    <section className="py-16 bg-white">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
          Current Openings at SIPL
        </h2>
        <p className="text-orange-500 text-lg font-medium">
          Growth, Learning, Challenge and Empowerment...
        </p>
      </div>

      {/* Table */}
      <div className="max-w-6xl mx-auto px-4 overflow-x-auto">
        <table className="w-full border-collapse rounded-xl overflow-hidden shadow-md">
          <thead>
            <tr className="bg-gradient-to-r from-orange-600 to-orange-400 text-white text-left">
              <th className="py-3 px-5 text-sm uppercase font-semibold">
                Date Posted
              </th>
              <th className="py-3 px-5 text-sm uppercase font-semibold">
                Designation
              </th>
              <th className="py-3 px-5 text-sm uppercase font-semibold">
                Location
              </th>
              <th className="py-3 px-5 text-sm uppercase font-semibold">
                Closing Date
              </th>
              <th className="py-3 px-5 text-sm uppercase font-semibold">
                Experience
              </th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-orange-500 to-orange-400 text-white hover:from-orange-600 hover:to-orange-500 transition-all duration-300 cursor-pointer border-b border-orange-300"
              >
                <td className="py-3 px-5 text-sm font-medium">
                  {job.datePosted}
                </td>
                <td className="py-3 px-5 text-sm font-medium">
                  {job.designation}
                </td>
                <td className="py-3 px-5 text-sm font-medium">{job.location}</td>
                <td className="py-3 px-5 text-sm font-medium">
                  {job.closingDate}
                </td>
                <td className="py-3 px-5 flex items-center justify-between text-sm font-medium">
                  {job.experience}
                  <ChevronDown className="w-4 h-4 ml-2 opacity-80" />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
