import { Link } from "react-router-dom";
import { NAV_ITEMS } from "../../data/navigation";
import "./Footer.css";

const Footer = () => (
  <footer className="footer-container">
    <div className="footer-grid">
      <section className="footer-details">
        <h2>Contact Details</h2>
        <p>
          <a href="tel:+447549966379">+44 7549 966379</a>
        </p>
        <p>
          <a href="mailto:academiabjjlifestyle@outlook.com">
            academiabjjlifestyle@outlook.com
          </a>
        </p>
      </section>
      <nav className="footer-details" aria-label="Footer navigation">
        <h2>Quick Links</h2>
        <ul>
          {NAV_ITEMS.filter((item) => item.path.startsWith("/")).map((item) => (
            <li key={item.path}>
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="footer-details">
        <h2>Location</h2>
        <address>
          Unit 3 Bennet Street
          <br />
          Ardwick, Manchester, M12 5AQ
        </address>
      </section>
    </div>
    <div className="footer-bottom">
      <p>
        © {new Date().getFullYear()} Academia BJJ Lifestyle. All rights
        reserved.
      </p>
      <p>
        Web designed by <a href="">Gan_Gumi</a>
      </p>
    </div>
  </footer>
);

export default Footer;
