// Carousel.jsx
import { useEffect, useState } from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { IMAGES } from "../data/Data";
import "./Carousel.css";

// How many cards fit per page at the current screen width
const getItemsPerPage = () => {
  if (window.matchMedia("(max-width: 600px)").matches) return 1;
  if (window.matchMedia("(max-width: 900px)").matches) return 2;
  return 4;
};

export default function Carousel() {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const onResize = () => setItemsPerPage(getItemsPerPage());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Group the images into pages
  const pages = [];
  for (let i = 0; i < IMAGES.length; i += itemsPerPage) {
    pages.push(IMAGES.slice(i, i + itemsPerPage));
  }

  const totalPages = pages.length;
  if (totalPages === 0) return null;

  // After a resize the saved index can be out of range
  const page = Math.min(currentIndex, totalPages - 1);

  const goNext = () => setCurrentIndex((page + 1) % totalPages);
  const goPrev = () => setCurrentIndex((page - 1 + totalPages) % totalPages);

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
          {pages.map((group, pageIndex) => (
            <div
              className="team-page"
              key={pageIndex}
              style={{ "--per-page": itemsPerPage }}
              inert={pageIndex !== page}
            >
              {group.map((image) => (
                <article className="team-card" key={image.id}>
                  <a
                    href={image.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <figure>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                      <figcaption>
                        <strong>{image.caption}</strong>
                        <span>{image.description}</span>
                      </figcaption>
                    </figure>
                  </a>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-arrow"
          onClick={goPrev}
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
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to page ${i + 1}`}
              aria-current={i === page ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-arrow"
          onClick={goNext}
          aria-label="Next coaches"
        >
          <ArrowForwardIosIcon fontSize="small" />
        </button>
      </div>
    </div>
  );
}
