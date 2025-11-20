import {NavLink, Outlet} from "react-router-dom";
import { Home, MessageCircle, Users, User } from "lucide-react";
import LogoutButton from "./logoutBtn.jsx";

export default function Layout() {
    return (
        <div className="appLayout">
            <aside className="sidebar">
                <nav>
                    <NavLink to="/feed" className={({isActive}) => isActive ? 'active' : ''}>
                        <span className="icon"><Home /></span> Feed
                    </NavLink>
                    <NavLink to="/profile" className={({isActive}) => isActive ? 'active' : ''}>
                        <span className="icon"><User /></span> Profile
                    </NavLink>
                    <NavLink to="/chats" className={({isActive}) => isActive ? 'active' : ''}>
                        <span className="icon"><MessageCircle /></span> Chats
                    </NavLink>
                    <NavLink to="/explore" className={({isActive}) => isActive ? 'active' : ''}>
                        <span className="icon"><Users /></span> Communities
                    </NavLink>
                    <LogoutButton />
                </nav>
            </aside>
            <main className="content">
                <Outlet />
            </main>
        </div>
    )
}