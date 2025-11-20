const marketplaces = [
  { name: "Amazon", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1280px-Amazon_logo.svg.png" },
  { name: "AbeBooks", img: "https://1000logos.net/wp-content/uploads/2020/07/AbeBooks-logo.jpg" },
  { name: "Biblio", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3S44R_EhKSBnh13kYUSyK8NjMimEMl9J5MA&s" },
  { name: "Alibris", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjvq6T0xV-yyDVPjJxB0jn1mjkl9yMe6HrbQ&s" },
  { name: "Walmart", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4paX0F3ml-10yX1zYKbbFlJMDdh-t95mJNg&s" },
];

const MarketplaceAPI = () => {
  return (
    <div className="w-full py-10 bg-white">
      <h2 className="text-xl font-semibold text-gray-800 mb-8 px-6">
        Marketplace API
      </h2>

      <div className="flex justify-center gap-10 flex-wrap">
        {marketplaces.map((market, index) => (
          <div
            key={index}
            className="flex items-center justify-center w-32 h-32 rounded-full bg-gray-50 shadow-md hover:shadow-lg transition-all"
          >
            <img
              src={market.img}
              alt={market.name}
              className="w-20 h-20 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketplaceAPI;
