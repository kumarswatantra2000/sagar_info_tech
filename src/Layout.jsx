import {Outlet } from "react-router"
import Navbar from "./component/navbar/Page"
import Footer from "./component/footer/Page";

const Layout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}
export default Layout;