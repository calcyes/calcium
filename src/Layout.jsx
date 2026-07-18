import { NavLink, Outlet } from "react-router-dom"
import Navbar from "./Components/Navbar/Navbar"
import Warning from "./Components/Warning/Warning"

export default function Layout() {
    return (
        <div>
            <Warning />
            <Navbar />
            <Outlet />
        </div>
    )
}