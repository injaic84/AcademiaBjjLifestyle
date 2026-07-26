import { useState } from "react";
import Slider from "react-slick";

//js
import { IMAGES } from '../data/Data';

//Material UI
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';


//css
import './Carousel.css'

export default function  Carousel() {
    

    return (
        <div className="team-slider-wrapper">
            {IMAGES.map((image) => (
                <div key={image.id} className="team-slide">
                    <Grid>
                        <Card className="team-card">
                            <a href={image.link} target="_blank" >
                                <img src={image.src} alt={image.alt}  />
                                <figcaption>
                                    {image.caption}
                                    
                                </figcaption>
                            </a>        
                        </Card>           
                    </Grid>
                </div>
            ))}
        </div>
    )


}