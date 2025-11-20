import { motion } from "framer-motion";

export default function CareerSection() {
  const sections = [
    {
      title: "Career With Us",
      content:
        "Our employees are our most important resource. SIPL is about caring for our employees and helping them to grow while they contribute to the organization’s goals. We respect those who work with us and consider them as partners, who share our vision, and not mere employees. This philosophy has paid rich dividends and today we are considered a preferred employer for software professionals across the globe. We are constantly looking for ways to strengthen our processes with a view to make our organization a “work place of the future.”",
    },
    {
      title: "Learning & Growth",
      content:
        "Our vision is to create and empower a workforce where every person’s weakness, skills and competencies are leveraged. Our people will be motivated with a strong sense of purpose, constantly seeking ongoing development and enhancement of their skills and competencies.",
    },
    {
      title: "Creating A Learning Team",
      content:
        "Everyone has the ability to learn, and SIPL makes it easy for everyone to be both competent and ready for expected challenges. We make sure that our employees develop their skills and abilities by building career paths within the organization, so they have the proper foundation to advance in their careers.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              {section.title}
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify">
              {section.content}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
