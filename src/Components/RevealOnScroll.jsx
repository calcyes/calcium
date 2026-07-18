import { useRef, useEffect, useState } from 'react';
import 'animate.css';

export default function RevealOnScroll({ children, animation = 'animate__fadeInUp', fast = false }) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // observer.unobserve(entry.target); // animate once
                } else {
                    setIsVisible(false)
                }
            },
            { threshold: 0.2 }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect(); // cleanup on unmount
    }, []);

    return (
        <div
            ref={ref}
            className={isVisible ? `animate__animated ${animation} ${fast ? "animate__faster" : ""}` : ''}
            style={{ opacity: isVisible ? undefined : 0 }}
        >
            {children}
        </div>
    );
}