import React from 'react'
import Banner from '../../careers/Banner';
import Jobopening from '../../careers/Jobopening';
import CareerSection from '../../careers/CareerSection';
import CareerCards from '../../careers/CareerCards';
import OfficeLocations from '../../homepage/OfficeLocations/Page';

const Careers = () => {
  return (
    <>
      <Banner />
      <Jobopening />
      <CareerSection />
      <CareerCards />
      <OfficeLocations />
    </>
  )
}

export default Careers;
