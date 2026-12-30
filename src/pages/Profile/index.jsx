
import { useState, useEffect } from "react";
import { Camera, Mail, User, Shield } from "lucide-react";
import "./style.css";

function Profile() {
    const [name, setName] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("nexora-profile") || "null");
        return saved?.name || "Muxlisa";
    });

    const [email, setEmail] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("nexora-profile") || "null");
        return saved?.email || "muxlisa@gmail.com";
    });

    const [role, setRole] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("nexora-profile") || "null");
        return saved?.role || "Administrator";
    });

    const handleSave = (e) => {
        e.preventDefault();

        localStorage.setItem(
            "nexora-profile",
            JSON.stringify({ name, email, role })
        );
        window.dispatchEvent(new Event("profileUpdated"));

        alert("Profile updated successfully!");
    };
    const [avatar, setAvatar] = useState(
        localStorage.getItem("nexora-avatar") || ""
    );

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Image size must be less than 2MB.");
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            const image = reader.result;

            localStorage.setItem("nexora-avatar", image);
            setAvatar(image);

            window.dispatchEvent(new Event("avatarUpdated"));
        };

        reader.readAsDataURL(file);
    };
    return (
        <div className="profile-page">
            <div className="profile-heading">
                <h2>My Profile</h2>
                <p>Manage your personal information.</p>
            </div>

            <div className="profile-card">
                <div className="profile-cover"></div>

                <div className="profile-main">
                    <div className="profile-large-avatar">
                        {avatar ? (
                            <img src={avatar} alt="Profile avatar" />
                        ) : (
                            name.charAt(0).toUpperCase()
                        )}

                        <label className="avatar-camera">
                            <Camera size={16} />
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarChange}
                                hidden
                            />
                        </label>
                    </div>

                    <h3>{name}</h3>
                    <p>{role}</p>
                </div>

                <form className="profile-form" onSubmit={handleSave}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <div className="profile-input">
                            <User size={17} />
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <div className="profile-input">
                            <Mail size={17} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Account Role</label>
                        <div className="profile-input">
                            <Shield size={17} />
                            <input
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            />
                        </div>
                    </div>

                    <button type="submit" className="profile-save">
                        Save Profile
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Profile;
