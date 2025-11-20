// import ContactSection from "../../services/ContactSection";
import OfficeLocations from "../../homepage/OfficeLocations/Page";
import SoftwareDevelopments from "../../services/SoftwareDevelopments";
import Specialization from "../../services/Specialization";
import TechStack from "../../services/TechStack";

const Services = () => {
  return (
    <>
      <SoftwareDevelopments />
      <Specialization />
      <TechStack />
      {/* <ContactSection /> */}
      <OfficeLocations />
    </>
  )
}

export default Services;
