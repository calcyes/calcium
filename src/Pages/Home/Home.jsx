import { useRef, useEffect, useState } from 'react';

import RevealOnScroll from '../../Components/RevealOnScroll';

import "./Home.css"
import "animate.css"

export default function Home() {

    const fadeIn = "animate__animated animate__fadeInUp";

    const cardList = [
        { title: "About Calc", description: "Some info about Calc." },
        { title: "About this Website", description: "The story behind this website." },
        { title: "Reach out", description: "Reach out to Calc cus why not" },
    ];

    return (
        <main>
            <div className="welcome">
                <h1 className="animate__animated animate__fadeInUp">Welcome to my Kingdom</h1>
                <p className="animate__animated animate__fadeInUp" style={{ animationDelay: "0.5s" }}>
                    Website made by Calc himself.
                </p>
            </div>
            <hr />
            <div className="next-options">
                <h2
                    className={`${fadeIn}`}
                    style={{animationDelay: `1s`}}
                >Explore</h2>



                <div className='card-container'>
                    {cardList.map(((cardData, index) => {
                        return (
                        <div
                            key={index}
                            className="card-wrapper animate__animated animate__fadeInUp"
                            style={{ animationDelay: `${1 + index * 0.2}s` }}
                        >
                            <div
                                key={index}
                                className="card"
                            >
                                {console.log(cardData)}
                                <h3>{cardData.title}</h3>
                                <p>{cardData.description}</p>
                                <button>Learn more</button>
                            </div>
                        </div>
                        )
                    }))}
                    {/* <div className="card animate__animated animate__fadeInUp">
                        <h3>Card Title</h3>
                        <p>Card short description</p>
                        <button>Learn more</button>
                    </div>
                    <div className="card">
                        <h3>Card Title</h3>
                        <p>Card short description</p>
                        <button>Learn more</button>
                    </div> */}
                </div>
            </div>

            <div style={{ height: 2000 }}>oh now</div>

            <RevealOnScroll fast={true}>
                <div>This fades in when scrolled into view</div>
                <div>So does this</div>
            </RevealOnScroll>


            <div style={{ height: 2000 }}>oh now</div>
        </main>
    )
}