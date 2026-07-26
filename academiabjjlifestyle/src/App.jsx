import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";
import { Outlet } from "react-router-dom";
//CSS
import "./assets/css/App.css";



function App() {
  return (
    <div className="app">
      <Header />
      <div className="container">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default App
