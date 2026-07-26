import { createBrowserRouter } from "react-router-dom";
import App from "../App";

//Pages
import Home from "../components/home/Home.jsx";
import About from "../components/about/About.jsx";
import Classes from "../components/classes/Classes.jsx";
import Affiliations from "../components/affiliations/Affiliations.jsx";
import Ecommerce from "../components/ecommerce/Ecommerce.jsx";
import Blog from "../components/blog/Blog.jsx";
import Contact from "../components/contact/Contact.jsx";
import Login from "../components/login/Login.jsx";


const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/classes",
        element: <Classes />,
      },
      {
        path: "/affiliations",
        element: <Affiliations />,
      },
      {
        path: "/ecommerce",
        element: <Ecommerce />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/login",
        element: <Login />,
      }
    ],
  },
]);

export default router;
