import HeroGrid from "../ui/HeroGrid.jsx";
import PageHeader from "../ui/PageHeader.jsx";
import Carousel from "./Carousel.jsx";
import { ABOUT_HERO, BIO } from "../../data/about";
import "./About.css";

const About = () => (
  <>
    <PageHeader title="Lucio Sergio Dos Santos" />
    <HeroGrid items={ABOUT_HERO} label="Photo gallery" />
    <div className="story-grid">
      <p>{BIO}</p>
    </div>
    <section className="our-staff">
      <h2>Our Coaching Team</h2>
      <Carousel />
    </section>
  </>
);

export default About;
