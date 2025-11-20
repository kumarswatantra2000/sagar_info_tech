import { motion } from "framer-motion";

export default function Banner() {
  const images = [
    "https://media.gettyimages.com/id/1424987998/photo/coworkers-embracing-and-talking-at-the-office.jpg?s=612x612&w=gi&k=20&c=yM5GpPETFr3ArP8UIVhSoXdblR8w-B71RnSBAR5Gc4g=",
    "https://media.istockphoto.com/id/1147384883/photo/positive-multi-racial-corporate-team-posing-looking-at-camera.jpg?s=612x612&w=0&k=20&c=fvWuvgNBFcEL5y_aPwvSkse_mqIghgrqpXPU2h3oo40=",
    "https://www.worldfinance.com/wp-content/uploads/2017/09/Friends.jpg",
    "https://image.cnbcfm.com/api/v1/image/100802907-170214822r.jpg?v=1532564676&w=1600&h=900",
    "https://www.entrepreneur.com/wp-content/uploads/sites/2/2016/05/20150713164328-friends-laptop-startup-business.jpeg",
    "https://floweraura-blog-img.s3.ap-south-1.amazonaws.com/How+to+celebrate+friendship+day+in+office/10+Ideas+To+Celebrate+Friendship+Day+In+Corporate.jpg",
    "https://cached.imagescaler.hbpl.co.uk/resize/scaleWidth/743/cached.offlinehbpl.hbpl.co.uk/news/OTM/Business-friends-Virgo11-Wikipedia-20160719095705562.jpg",
    "https://cdn.shedefined.com.au/wp-content/uploads/2022/05/25151839/Female-best-friends-share-advice-on-running-their-own-business-960x540-1.jpg",
    // "/life/9.jpg",
    // "/life/10.jpg",
    // "/life/11.jpg",
    // "/life/12.jpg",
  ];

  return (
    <section className="py-16 bg-white">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-orange-500 mb-3">
          Life @ SIPL
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A glimpse of our vibrant work culture — collaboration, celebration,
          and creativity at its best.
        </p>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-xl shadow-md hover:shadow-xl group"
          >
            <img
              src={src}
              alt={`Life at SIPL ${index + 1}`}
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
