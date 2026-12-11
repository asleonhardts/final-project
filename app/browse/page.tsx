// Made by Alejandra Leonhardt
// The browse page accessible by the navigation bar
// Used for users to explore new hobbies to try out or write about

import styled from "styled-components";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const StyledImages=styled.div`
    display: flex;
    justify-content: center;
    flex-wrap: wrap;

    div {
        text-align: center;
        margin: 4% 1%;
    }

    /* object-fit: cover was used to better format the images without warping */
    img {
        width: 250px;
        height: 200px;
        object-fit: cover;
        box-shadow: 0 0 10px black;
        border-radius: 10px;
    }
    
    p {
        margin: 12px auto 0;
        font-family: Verdana, Helvetica, Arial, sans-serif;
        font-size: 16px;
        letter-spacing: 0.5px;
        text-align: center;
    }
`;

const StyledH3=styled.h3`
    margin-top: 5vh;
    font-family: Verdana, Helvetica, Arial, sans-serif;
    text-align: center;
`;

export default function Browse() {
    return (
        <>
            <Header/>
            <StyledH3>Explore New Interests!</StyledH3>

            {/* Displaying the images and subtitles of hobbies */}
            <StyledImages>
                <div>
                    <img src="/images/gym.jpg" alt="gym"/>
                    <p>Working out</p>
                </div>
                <div>
                    <img src="/images/cooking.jpg" alt="cooking"/>
                    <p>Cooking</p>
                </div>
                <div>
                    <img src="/images/guitar.jpg" alt="guitar"/>
                    <p>Playing Guitar</p>
                </div>
                <div>
                    <img src="/images/running.jpg" alt="running"/>
                    <p>Running</p>
                </div>
                <div>
                    <img src="/images/painting.jpg" alt="painting"/>
                    <p>Painting</p>
                </div>
                <div>
                    <img src="/images/photography.jpg" alt="photography"/>
                    <p>Photography</p>
                </div>
                <div>
                    <img src="/images/singing.jpg" alt="singing"/>
                    <p>Singing</p>
                </div>
                <div>
                    <img src="/images/reading.jpg" alt="reading"/>
                    <p>Reading</p>
                </div>
            </StyledImages>
            <Footer/>
        </>
    );
}