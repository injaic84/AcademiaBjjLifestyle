import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import Home from "../components/home/Home.jsx";
import About from "../components/about/About.jsx";
import Classes from "../components/classes/Classes.jsx";
import Affiliations from "../components/affiliations/Affiliations.jsx";
import ComingSoon from "../components/status/ComingSoon.jsx";
import NotFound from "../components/status/NotFound.jsx";

const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/classes", element: <Classes /> },
      { path: "/affiliations", element: <Affiliations /> },
      // Replace ComingSoon with your own components when they are ready
      { path: "/ecommerce", element: <ComingSoon title="Shop" /> },
      { path: "/blog", element: <ComingSoon title="Blog / News" /> },
      { path: "/contact", element: <ComingSoon title="Contact" /> },
      { path: "/login", element: <ComingSoon title="Login" /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
