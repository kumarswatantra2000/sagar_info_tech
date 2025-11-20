const products = [
  {
    name: "Shortly",
    img: "https://png.pngtree.com/png-clipart/20230804/original/pngtree-opening-soon-red-rubber-shortly-vector-picture-image_9538363.png", // replace with actual image link
  },
  {
    name: "Courier Mitra",
    img: "https://5.imimg.com/data5/SELLER/Default/2023/9/347102853/PP/PE/XI/1356578/courier-mitra-courier-management-software.jpg",
  },
  {
    name: "Ship Sagar",
    img: "https://p7.hiclipart.com/preview/856/579/733/5bbca7eeda31f-thumbnail.jpg",
  },
  {
    name: "Mail Sagar",
    img: "https://file.aiquickdraw.com/imgcompressed/img/compressed_933e3fed042ea8791ddfc0c3d328f37a.webp",
  },
  {
    name: "Track Mitra",
    img: "https://play-lh.googleusercontent.com/P4HoA_TLv1R_VPC38ODiuEzOAMhoBNkFIki8lEwYl_bFjqqyIVGue7p2xjRjeR4cTI91jvdnHys-mvJ4AcWI",
  },
  {
    name: "Domain Sagar",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_e6MWUYGAbyFggfo4Hld3rnkeggfdn0-vNg&s",
  },
  {
    name: "Online IRN",
    img: "https://img.freepik.com/premium-vector/irn-logo-irn-letter-irn-letter-logo-design-initials-irn-logo-linked-with-circle-uppercase-monogram-logo-irn-typography-technology-business-real-estate-brand_229120-75721.jpg",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-xl font-semibold mb-6">Featured Products</h2>
      <div className="bg-white shadow-md rounded-xl p-6 flex flex-wrap justify-center items-center gap-6">
        {products.map((product, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 flex justify-center items-center w-32 h-20 hover:shadow-lg transition"
          >
            <img
              src={product.img}
              alt={product.name}
              className="max-h-10 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;

