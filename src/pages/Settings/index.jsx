import { useState, useEffect } from "react";
import "./style.css";

function Settings() {
    const [name, setName] = useState("Muxlisa Rustambekova");
    const [email, setEmail] = useState("muxlisa@gmail.com");
    const [role, setRole] = useState("Administrator");
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [dashboardUpdates, setDashboardUpdates] = useState(true);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const savedSettings = localStorage.getItem("nexora-settings");

        if (savedSettings) {
            const settings = JSON.parse(savedSettings);

            setName(settings.name);
            setEmail(settings.email);
            setRole(settings.role);
            setEmailNotifications(settings.emailNotifications);
            setDashboardUpdates(settings.dashboardUpdates);
        }
    }, []);
    const handleSave = () => {
        localStorage.setItem(
            "nexora-settings",
            JSON.stringify({
                name,
                email,
                role,
                emailNotifications,
                dashboardUpdates,
            })
        );

        setSaved(true);
    };

    return (
        <div className="settings-page">
            <div className="settings-heading">
                <h2>Settings</h2>
                <p>Manage your account preferences.</p>
            </div>

            <div className="settings-card">
                <h3>Profile Information</h3>

                <div className="settings-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Role</label>
                        <input value={role} onChange={(e) => setRole(e.target.value)} />
                    </div>

                    <button className="save-settings" onClick={handleSave}>
                        Save Changes
                    </button>

                    {saved && <p className="saved-message">Changes saved successfully!</p>}
                </div>
            </div>

            <div className="settings-card">
                <h3>Preferences</h3>

                <div className="preference-item">
                    <div>
                        <h4>Email Notifications</h4>
                        <p>Receive updates about your account.</p>
                    </div>
                    <input
                        type="checkbox"
                        checked={emailNotifications}
                        onChange={(e) => setEmailNotifications(e.target.checked)}
                    />
                </div>

                <div className="preference-item">
                    <div>
                        <h4>Dashboard Updates</h4>
                        <p>Receive important dashboard notifications.</p>
                    </div>
                    <input
                        type="checkbox"
                        checked={dashboardUpdates}
                        onChange={(e) => setDashboardUpdates(e.target.checked)}
                    />
                </div>
            </div>
        </div>
    );
}

export default Settings;