import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ThumbsUp, Users, UserCheck, Network } from "lucide-react";

export default function Contect() {
  const stats = [
    {
      icon: <ThumbsUp className="w-12 h-12 text-white" />,
      number: "22+",
      label: "Years of Excellence",
    },
    {
      icon: <Users className="w-12 h-12 text-white" />,
      number: "2150+",
      label: "Satisfied Clients",
    },
    {
      icon: <UserCheck className="w-12 h-12 text-white" />,
      number: "80+",
      label: "Dedicated Experts",
    },
    {
      icon: <Network className="w-12 h-12 text-white" />,
      number: "38+",
      label: "Global Partners",
    },
  ];

  return (
    <section className="py-20 bg-white text-center">
      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold text-gray-900 mb-4"
      >
        Contact Us
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-lg text-orange-500 mb-8 max-w-2xl mx-auto"
      >
        Drop us a line or give us a ring. We love to hear from you and are happy
        to answer any questions.
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold mb-16 transition-all duration-300 shadow-md hover:shadow-lg">
          Get in Touch →
        </Button>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl shadow-lg p-10 flex flex-col items-center text-white hover:scale-105 transition-transform duration-300"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-5xl font-extrabold mb-2">{item.number}</h3>
            <p className="text-white/90 text-lg">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}