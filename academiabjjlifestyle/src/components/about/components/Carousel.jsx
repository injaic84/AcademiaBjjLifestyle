import { useState } from "react";
//js
import { IMAGES } from '../data/Data';
//css
import './Carousel.css'
//MUI
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function  Carousel() {
    //Define the number of Pages
const itemsPerPage = 4;
const totalPages = Math.ceil(IMAGES.length / itemsPerPage);
    //set UseState
 const [currentIndex, setCurrentIndex] = useState(0);

 // write the navigation logic - Previous and Next Slide
 const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
 }

 const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
 }

// write navigation logic - Dots & Thumbnails
 const goToIndex = (index) => {
    if (index >= 0 && index < totalPages) {
        setCurrentIndex(index);
    }
 }

 //Set up the pages in groups
 const pages = [];
for (let i = 0; i < IMAGES.length; i += itemsPerPage) {
    pages.push(IMAGES.slice(i, i + itemsPerPage));
}

    return (
    <div className="carousel-container">
    <div className="team-slider-wrapper" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {pages.map((page, pageIndex) => (
            <div className="team-page" key={pageIndex}>
                {page.map((image) => (
                    <div key={image.id} className="team-slide">
                        <div className="team-card">
                            <a href={image.link} target="_blank" rel="noopener noreferrer">
                                <figure>
                                    <img src={image.src} alt={image.alt} />
                                    <figcaption>{image.caption}</figcaption>
                                    <p>{image.description}</p>
                                </figure>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        ))}
    </div>

    <button onClick={goPrev}><ArrowBackIosIcon /></button>
    <button onClick={goNext}><ArrowForwardIosIcon /></button>
</div>
    )
}