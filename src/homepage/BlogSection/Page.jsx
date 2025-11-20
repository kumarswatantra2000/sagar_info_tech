import React from 'react';

const blogs = [
  {
    title: "WordPress Malware Removal Guide for Beginners",
    description: "Is your WordPress site hacked? Follow this easy malware removal guide for non-technical users. Clean",
    image: "https://www.sagarinfotech.com/ImageHandler.ashx?Type=BlogImageFile&ID=80104",
    date: "October 3, 2025",
    link: "#"
  },
  {
    title: "Parcel Management System Guide Features and Benefits",
    description: "Learn what a Parcel Management System is, its features, benefits, and use cases. Discover how PMS st...",
    image: "https://www.sagarinfotech.com/ImageHandler.ashx?Type=BlogImageFile&ID=90122",
    date: "September 24, 2025",
    link: "#"
  },
  {
    title: "Complete Guide to Website Maintenance Services in Delhi NCR",
    description: "Get expert website maintenance services in Delhi NCR. Sagar Informatics offers yearly & half-yearly...",
    image: "https://www.sagarinfotech.com/ImageHandler.ashx?Type=BlogImageFile&ID=80100",
    date: "September 16, 2025",
    link: "#"
  },
];

const BlogSection = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">Blog</h2>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {blogs.map((blog, index) => (
          <div key={index} className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold mb-2">{blog.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{blog.description}</p>
              <div className="flex justify-between items-center text-sm text-blue-600">
                <a href={blog.link} className="hover:underline flex items-center gap-1">
                  Read More <span className="text-base">&#10140;</span>
                </a>
                <span className="text-gray-500">{blog.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;



