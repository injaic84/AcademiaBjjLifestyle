import { HOMEPAGE } from "../data/Data";

const HomeInfo = () => (
  <ul className="home-grid-container">
    {HOMEPAGE.map((item) => (
      <li className="welcome-grid" key={item.title}>
        {item.src && <img src={item.src} alt={item.title} loading="lazy" />}
        <div className="welcome-text">
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </div>
      </li>
    ))}
  </ul>
);

export default HomeInfo;
