
import { useState, useEffect, useRef } from "react";
import {
    User,
    Settings,
    LogOut,
    ChevronDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);
    const [profileName, setProfileName] = useState(() => {
        const saved = JSON.parse(
            localStorage.getItem("nexora-profile") || "null"
        );

        return saved?.name || "Muxlisa";
    });

    const [avatar, setAvatar] = useState(
        localStorage.getItem("nexora-avatar") || ""
    );

    useEffect(() => {
        const updateProfile = () => {
            const saved = JSON.parse(
                localStorage.getItem("nexora-profile") || "null"
            );

            setProfileName(saved?.name || "Muxlisa");
            setAvatar(localStorage.getItem("nexora-avatar") || "");
        };

        window.addEventListener("profileUpdated", updateProfile);
        window.addEventListener("avatarUpdated", updateProfile);

        return () => {
            window.removeEventListener("profileUpdated", updateProfile);
            window.removeEventListener("avatarUpdated", updateProfile);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="profile-dropdown" ref={dropdownRef}>
            <button
                className="profile-trigger"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="profile-avatar">
                    {avatar ? (
                        <img src={avatar} alt="Profile" />
                    ) : (
                        profileName.charAt(0).toUpperCase()
                    )}
                </div>

                <div className="profile-info">
                    <h4>{profileName}</h4>
                    <span>Administrator</span>
                </div>

                <ChevronDown size={16} />
            </button>

            {isOpen && (
                <div className="profile-menu">
                    <button
                        onClick={() => {
                            navigate("/profile");
                            setIsOpen(false);
                        }}
                    >
                        <User size={17} />
                        Profile
                    </button>

                    <button
                        onClick={() => {
                            navigate("/settings");
                            setIsOpen(false);
                        }}
                    >
                        <Settings size={17} />
                        Settings
                    </button>

                    <div className="profile-menu-divider"></div>

                    <button
                        className="logout-button"
                        onClick={() => {
                            const confirmLogout = window.confirm(
                                "Are you sure you want to log out?"
                            );

                            if (confirmLogout) {
                                setIsOpen(false);
                                alert("You have been logged out successfully!");
                            }
                        }}
                    >
                        <LogOut size={17} /> Logout
                    </button>
                </div>
            )}
        </div>
    );
}

export default ProfileDropdown;
