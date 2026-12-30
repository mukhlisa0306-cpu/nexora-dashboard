
import { useState, useEffect } from "react";
import { Bell, Check, X } from "lucide-react";
import "./style.css";

function Notifications() {
    const [isOpen, setIsOpen] = useState(false);

    const [notifications, setNotifications] = useState(() => {
        const savedNotifications = localStorage.getItem(
            "nexora-notifications"
        );

        return savedNotifications
            ? JSON.parse(savedNotifications)
            : [
                {
                    id: 1,
                    title: "New customer registered",
                    message: "A new customer has joined Nexora.",
                    time: "5 minutes ago",
                    read: false,
                },
                {
                    id: 2,
                    title: "Revenue increased",
                    message: "Your monthly revenue has increased by 12.5%.",
                    time: "1 hour ago",
                    read: false,
                },
                {
                    id: 3,
                    title: "New subscription",
                    message: "A new Premium subscription was created.",
                    time: "Yesterday",
                    read: true,
                },
            ];
    });

    useEffect(() => {
        localStorage.setItem(
            "nexora-notifications",
            JSON.stringify(notifications)
        );
    }, [notifications]);

    const unreadCount = notifications.filter(
        (item) => !item.read
    ).length;

    const markAsRead = (id) => {
        setNotifications(
            notifications.map((item) =>
                item.id === id ? { ...item, read: true } : item
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications(
            notifications.map((item) => ({
                ...item,
                read: true,
            }))
        );
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const addNotification = () => {
        const newNotification = {
            id: Date.now(),
            title: "New notification",
            message: "This is a new Nexora notification.",
            time: "Just now",
            read: false,
        };

        setNotifications((prev) => [
            newNotification,
            ...prev,
        ]);
    };

    return (
        <div className="notifications-wrapper">
            <button
                className="notification"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Bell size={19} />
                {unreadCount > 0 && (
                    <span className="notification-dot"></span>
                )}
            </button>

            {isOpen && (
                <div className="notifications-panel">
                    <div className="notifications-header">
                        <div>
                            <h3>Notifications</h3>
                            <p>{unreadCount} unread messages</p>
                        </div>

                        <button onClick={() => setIsOpen(false)}>
                            <X size={18} />
                        </button>
                    </div>

                    <button
                        className="mark-all-read"
                        onClick={markAllAsRead}
                    >
                        <Check size={15} />
                        Mark all as read
                    </button>
                    <button
                        className="clear-all"
                        onClick={clearAll}
                    >
                        Clear all
                    </button>
                    <button
                        className="add-notification"
                        onClick={addNotification}
                    >
                        + Add notification
                    </button>

                    <div className="notifications-list">
                        {notifications.length === 0 ? (
                            <div className="empty-notifications">
                                <Bell size={30} />
                                <h4>No notifications</h4>
                                <p>You're all caught up!</p>
                            </div>
                        ) : (
                            notifications.map((item) => (
                                <div
                                    key={item.id}
                                    className={`notification-item ${item.read ? "read" : "unread"
                                        }`}
                                >
                                    <div className="notification-content">
                                        <h4>{item.title}</h4>
                                        <p>{item.message}</p>
                                        <span>{item.time}</span>
                                    </div>

                                    {!item.read && (
                                        <button
                                            className="mark-read"
                                            onClick={() => markAsRead(item.id)}
                                            title="Mark as read"
                                        >
                                            <Check size={16} />
                                        </button>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Notifications;
