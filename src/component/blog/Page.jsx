import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaRegCommentDots } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";

export default function Page() {
  const blogs = [
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB3XyaYh85C_5MNYgeUCzQaCA8KZqkzYV3NA&s",
      title: "WordPress Malware Removal Guide for Beginners",
      description:
        "Is your WordPress site hacked? Follow this easy malware removal guide for non-technical users and clean your site quickly and safely.",
      date: "October 3, 2025",
      comments: "0 Comment(s)",
    },
    {
      image: "https://www.sagarinfotech.com/ImageHandler.ashx?Type=BlogImageFile&ID=90122",
      title: "Parcel Management System Guide – Features and Benefits",
      description:
        "Learn what a Parcel Management System is, its features, benefits, and use cases. Discover how PMS streamlines logistics and e-commerce handling.",
      date: "September 24, 2025",
      comments: "0 Comment(s)",
    },
     {
      image: "https://www.sagarinfotech.com/ImageHandler.ashx?Type=BlogImageFile&ID=90122",
      title: "Complete Guide to Website Maintenance Services in Delhi NCR",
      description:
        "Learn what a Parcel Management System is, its features, benefits, and use cases. Discover how PMS streamlines logistics and e-commerce handling.",
      date: "September 16, 2025",
      comments: "0 Comment(s)",
    },
     {
      image: "https://www.sagarinfotech.com/ImageHandler.ashx?Type=BlogImageFile&ID=90122",
      title: "Case Study Upgrading from Legacy ASP to ASP NET Core",
      description:
        "Learn what a Parcel Management System is, its features, benefits, and use cases. Discover how PMS streamlines logistics and e-commerce handling.",
      date: "September 3, 2025",
      comments: "0 Comment(s)",
    },

  ];

  return (
    <section className="bg-gray-50 py-12 px-4 md:px-8">
      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mb-10 flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 px-4 py-2 text-gray-700 focus:outline-none"
        />
        <button className="bg-orange-500 text-white px-4 py-2 hover:bg-orange-600 transition">
          <i className="fas fa-search"></i> 🔍
        </button>
      </div>

      {/* Blog Cards */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
        {blogs.map((blog, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white shadow-md hover:shadow-xl transition-all duration-300 rounded-lg overflow-hidden"
          >
            {/* Image */}
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-56 object-cover"
            />

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 leading-snug hover:text-orange-500 transition">
                {blog.title}
              </h3>
              <p className="text-gray-700 text-sm mb-4">{blog.description}</p>

              {/* Footer Info */}
              <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-3">
                <div className="flex items-center gap-2">
                  <FaRegCalendarAlt className="text-orange-500" />
                  <span>{blog.date}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaRegCommentDots className="text-orange-500" />
                  <span>{blog.comments}</span>
                </div>

                <div className="flex items-center gap-3 text-orange-500">
                  <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
                  <FaTwitter className="hover:text-sky-500 cursor-pointer" />
                  <FaLinkedinIn className="hover:text-blue-700 cursor-pointer" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

