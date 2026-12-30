import { Search, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./style.css";
import Notifications from "../Notifications";
import ProfileDropdown from "../ProfileDropdown";

function Header({ theme, setTheme }) {
    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const location = useLocation();

    const pageTitles = {
        "/": "Overview",
        "/analytics": "Analytics",
        "/customers": "Customers",
        "/settings": "Settings",
    };

    const currentTitle = pageTitles[location.pathname] || "Dashboard";

    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (query.trim()) {
            navigate(`/customers?search=${encodeURIComponent(query)}`);
        }
    };

    return (
        <header className="header">
            <div className="header-title">
                <h2>{currentTitle}</h2>
                <p>
                    {currentTitle === "Overview"
                        ? "Welcome back! Here's what's happening today."
                        : `Manage your ${currentTitle.toLowerCase()} information.`}
                </p>
            </div>

            <div className="header-actions">
                <form className="search-box" onSubmit={handleSearch}>
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search customers..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </form>

                <button className="theme-toggle" onClick={toggleTheme}>
                    {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                </button>

                <Notifications />

                <ProfileDropdown />
            </div>
        </header>
    );
}

export default Header;