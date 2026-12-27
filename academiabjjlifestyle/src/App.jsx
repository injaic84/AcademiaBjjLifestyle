import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";

const App = () => (
  <>
    <Header />
    <main>
      <Outlet />
    </main>
    <Footer />
    <ScrollRestoration />
  </>
);

export default App;
