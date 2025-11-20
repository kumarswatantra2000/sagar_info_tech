import BlogSection from "../../homepage/BlogSection/Page";
import FeaturedProductAI from "../../homepage/FeaturedProductAI/Page";
import FeaturedProducts from "../../homepage/FeaturedProducts/Page";
import MarketplaceAPI from "../../homepage/MarketplaceAPI/Page";
import OfficeLocations from "../../homepage/OfficeLocations/Page";
import Ourproducts from "../../homepage/ourproducts/Page";
import ServicesSection from "../../homepage/ServicesSection/Page";
import ShippingApiExpertise from "../../homepage/ShippingApiExpertise/Page";
import SoftwareDevelopment from "../../homepage/SoftwareDevelopment/Page";
const LandingPage = () => {
  return (
    <div>
      <FeaturedProducts />
      <Ourproducts />
      <ShippingApiExpertise />
      <MarketplaceAPI />
      <FeaturedProductAI />
      <SoftwareDevelopment />
      <ServicesSection />
      <BlogSection />
      <OfficeLocations />
    </div>
  )
}

export default LandingPage;
