import { NavLink, Outlet } from "react-router-dom"
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="left-side">
                <div className="brand"><NavLink to="/" end className="brand-text">Calcium.dev</NavLink></div>

                <ul className="links">
                    <li><NavLink to="/" end>Home</NavLink></li>
                    <li><NavLink to="about">About</NavLink></li>
                    <li><NavLink to="contacts">F.A.Q</NavLink></li>
                    <li><NavLink to="contacts">Contacts</NavLink></li>
                </ul>
            </div>

            <div className="right-side">
                <div>Nothing here yes heh</div>
            </div>
        </nav>
    )
}