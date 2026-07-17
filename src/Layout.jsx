import { NavLink, Outlet } from "react-router-dom"
import Navbar from "./Components/Navbar/Navbar"

export default function Layout() {
    return (
        <div>
            <Navbar />
            <Outlet />
        </div>
    )
}