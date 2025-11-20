import { motion } from "framer-motion";

export default function CareerCards() {
  const cards = [
    {
      title: "Beyond Recruitment",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      description:
        "We believe that a healthy learning environment is critical for individual development. We have an extensive training and development program, which focuses on the learning and development needs of our people. This group's primary responsibility is to identify and fill competency gaps by providing relevant technical, business and leadership skills. Our open systems and flexible structures encourage creativity and new ideas, which allow our employees to continually grow.",
    },
    {
      title: "Career & Development",
      image: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=800&q=80",
      description:
        "At SIPL, we believe that our employees are the key to our success. We have built a culture that draws on their talents and motivates them to achieve their career goals. Once we recruit someone, we ensure that they get every opportunity to maximize their potential and shape their career. Our training and development group helps shape our workforce by identifying and filling skill gaps, making sure everyone learns from others in the organization and applies what they’ve learned.",
    },
    {
      title: "Join Our Team",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      description:
        "Our employees are our most important resource. We invest in every employee and nurture their potential to ensure that they grow and contribute to the organization's goals. We respect those who work with us and consider them partners, not mere employees. This philosophy has paid rich dividends and today we are considered a preferred employer for software professionals across the globe. We are proud of having developed a culture that is highly focused and hardworking.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-3">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-900 mb-3 text-center">
                {card.title}
              </h3>
              <p className="text-gray-700 text-justify leading-relaxed text-[15px]">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
