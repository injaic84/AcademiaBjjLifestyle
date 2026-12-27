import { useState } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { COACHES } from "../../data/about";
import "./Carousel.css";

const getPerPage = () => {
  if (window.matchMedia("(max-width: 600px)").matches) return 1;
  if (window.matchMedia("(max-width: 900px)").matches) return 2;
  return 4;
};

export default function Carousel() {
  const isMobile = useMediaQuery("(max-width: 600px)");
  const isTablet = useMediaQuery("(max-width: 900px)");
  const perPage = isMobile ? 1 : isTablet ? 2 : 4;

  const [index, setIndex] = useState(0);

  const pages = [];
  for (let i = 0; i < COACHES.length; i += perPage) {
    pages.push(COACHES.slice(i, i + perPage));
  }
  const total = pages.length;
  if (total === 0) return null;
  const page = Math.min(index, total - 1);

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Coaching team"
    >
      <div className="carousel-viewport">
        <div
          className="team-slider-wrapper"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {pages.map((group, i) => (
            <div
              className="team-page"
              key={i}
              style={{ "--per-page": perPage }}
              // Set through a ref so it works in React 18 and 19
              ref={(el) => {
                if (el) el.inert = i !== page;
              }}
            >
              {group.map((coach) => (
                <figure className="team-card" key={coach.id}>
                  <img src={coach.src} alt={coach.name} loading="lazy" />
                  <figcaption>
                    <strong>{coach.name}</strong>
                    <span>{coach.description}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      {total > 1 && (
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => setIndex((page - 1 + total) % total)}
            aria-label="Previous coaches"
          >
            <ArrowBackIosNewIcon fontSize="small" />
          </button>
          <div className="carousel-dots">
            {pages.map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === page ? "dot active" : "dot"}
                onClick={() => setIndex(i)}
                aria-label={`Go to page ${i + 1}`}
                aria-current={i === page ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => setIndex((page + 1) % total)}
            aria-label="Next coaches"
          >
            <ArrowForwardIosIcon fontSize="small" />
          </button>
        </div>
      )}
    </div>
  );
}
