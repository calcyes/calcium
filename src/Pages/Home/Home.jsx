import { useRef, useEffect, useState } from 'react';

import RevealOnScroll from '../../Components/Navbar/RevealOnScroll';

import "./Home.css"
import "animate.css"

export default function Home() {

    return (
        <div>
            <h1 className="animate__animated animate__fadeInDown">Welcome to my Kingdom</h1>

            <div style={{ height: 2000 }}>oh now</div>

            <RevealOnScroll fast={true}>
                <div>This fades in when scrolled into view</div>
                <div>So does this</div>
            </RevealOnScroll>


            <div style={{ height: 2000 }}>oh now</div>
        </div>
    )
}