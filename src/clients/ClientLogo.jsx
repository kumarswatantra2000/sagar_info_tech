import { motion } from "framer-motion";

export default function ClientLogo() {
  const clients = [
    "/logos/abstem.png",
    "/logos/dtdc.png",
    "/logos/maxlife.png",
    "/logos/tatapower.png",
    "/logos/dhanistocks.png",
    "/logos/maxbupa.png",
    "/logos/dss.png",
    "/logos/indianlaw.png",
    "/logos/arcos.png",
    "/logos/onpoint.png",
    "/logos/techmahindra.png",
    "/logos/mega.png",
    "/logos/kvb.png",
    "/logos/religare.png",
    "/logos/express.png",
    "/logos/vkc.png",
    "/logos/skyjet.png",
    "/logos/khanbaghuwale.png",
    "/logos/quess.png",
    "/logos/totalimports.png",
    "/logos/cgom.png",
    "/logos/habitus.png",
    "/logos/kambson.png",
    "/logos/gracious.png",
    "/logos/gyan.png",
    "/logos/deepblue.png",
    "/logos/tops.png",
    "/logos/rathi.png",
    "/logos/bombino.png",
    "/logos/parsell.png",
  ];

  return (
    <section className="py-20 bg-gray-50">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-3">Our Clients</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We’re proud to have worked with some of the most trusted names across
          industries.
        </p>
      </div>

      {/* Logos Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 max-w-7xl mx-auto px-6">
        {clients.map((logo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.03, duration: 0.4 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center hover:shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={logo}
              alt={`Client ${index + 1}`}
              className="max-h-16 object-contain grayscale hover:grayscale-0 transition duration-300"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
