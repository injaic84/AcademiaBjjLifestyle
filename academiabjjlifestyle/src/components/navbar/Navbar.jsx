import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAV_ITEMS } from "../../data/navigation";
import "./Navbar.css";

const Navbar = () => {
  const { key } = useLocation();
  // The menu is open only for the page where it was opened
  const [openedAt, setOpenedAt] = useState(null);
  const isOpen = openedAt === key;
  const close = () => setOpenedAt(null);

  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && setOpenedAt(null);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" className="navbar-logo" onClick={close}>
        Academia BJJ Lifestyle
      </NavLink>

      <ul id="nav-menu" className={isOpen ? "nav-menu active" : "nav-menu"}>
        {NAV_ITEMS.map(({ path, label }) => (
          <li key={path}>
            {path.startsWith("http") ? (
              <a href={path} className="new-btn" onClick={close}>{label}</a>
            ) : (
              <NavLink to={path} className="new-btn" onClick={close}>{label}</NavLink>
            )}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={isOpen ? "hamburger active" : "hamburger"}
        onClick={() => setOpenedAt(isOpen ? null : key)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls="nav-menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
};

export default Navbar;
