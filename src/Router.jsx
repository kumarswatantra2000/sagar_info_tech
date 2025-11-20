import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import LandingPage from "./component/landingPage/Page";
import NotFound from "./component/notfound/Page";
import Product from "./component/product/Page";
import Services from "./component/services/Page";
import Clients from "./component/clients/Page";
import Portfolio from "./component/portfolio/Page";
import Careers from "./component/careers/Page";
import Contact from "./component/contact/Page";
import Blog from "./component/blog/Page";
import GetFreeDemo from "./component/getFreeDemo/Page";
import SoftwareDevelopments from "./services/SoftwareDevelopments";
import Websitedevelopment from "./websitedevelopment/Page";

const router = createBrowserRouter([
    {
        path: "/",
        element:<Layout/>,
        children: [
             {
                path: "",
                index: true,
                element: <LandingPage/>
            },
             {
                path: "/product",
                element: <Product/>
            },
             {
                path: "/services/SoftwareDevelopments",
                element: <Services/>
            },
            {
                path: "/services/websitedevelopment",
                element: <Services/>

            },
            {
                path: "/clients",
                element: <Clients/>
            },
            {
                path: "/portfolio",
                element: <Portfolio/>
            },
            {
                path: "/careers",
                element: <Careers/>
            },
            {
                path: "/contact",
                element: <Contact/>
            },
             {
                path: "/blog",
                element: <Blog/>
            },
            {
                path: "/GetFreeDemo",
                element: <GetFreeDemo/>
            },
             {
                path: "#",
                element: <NotFound/>
            },
        ]

    }

]);

export default router;





