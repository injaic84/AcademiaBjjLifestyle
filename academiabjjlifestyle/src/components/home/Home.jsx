import { HOME_HERO, HOMEPAGE } from "../../data/home";
import "./Home.css";

const Home = () => (
  <>
    <img className="home-hero" src={HOME_HERO.src} alt={HOME_HERO.alt} />

    <ul className="home-grid-container">
      {HOMEPAGE.map((item, index) => {
        const Title = index === 0 ? "h1" : "h2";
        return (
          <li className="welcome-grid" key={item.title}>
            <img src={item.src} alt="" loading="lazy" />
            <div className="welcome-text">
              <Title>{item.title}</Title>
              <p>{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  </>
);

export default Home;
