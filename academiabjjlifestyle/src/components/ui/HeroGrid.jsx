import "./HeroGrid.css";

const HeroGrid = ({ items, label }) => (
  <section className="hero-grid" aria-label={label}>
    <ul>
      {items.map((item) => (
        <li key={item.title}>
          <img src={item.src} alt={item.title} />
        </li>
      ))}
    </ul>
  </section>
);

export default HeroGrid;
