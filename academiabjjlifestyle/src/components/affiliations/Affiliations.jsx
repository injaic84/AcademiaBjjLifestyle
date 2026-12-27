import { GYMS } from "../../data/gyms";
import "./Affiliations.css";

const Affiliations = () => (
  <>
    <section className="page-header">
      <h1>Our Affiliated Gyms</h1>
    </section>
    <section className="container affiliations">
      <ul className="gym-grid">
        {GYMS.map((gym) => (
          <li key={gym.id} className="gym-card">
            <a href={gym.link} target="_blank" rel="noopener noreferrer">
              <figure>
                <img src={gym.src} alt={`Academia BJJ Lifestyle ${gym.name} UK`} loading="lazy" />
                <figcaption>
                  {gym.name}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </figcaption>
              </figure>
            </a>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default Affiliations;
