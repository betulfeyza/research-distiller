"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState } from "react";

export default function UserProfileSection() {
    const { user, logout } = useAuth();
    const [showDropdown, setShowDropdown] = useState(false);

    if (!user) {
        return (
            <div className="user-profile-section" style={{
                padding: "2rem",
                background: "white",
                borderRadius: "1rem",
                border: "1px solid var(--color-border, #e2e8f0)",
                marginTop: "2rem",
                textAlign: "center"
            }}>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem", fontWeight: "600" }}>
                    Join Our Community
                </h3>
                <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
                    Create an account to save your research interests and get personalized summaries.
                </p>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                    <Link href="/login" className="btn btn-ghost">
                        Login
                    </Link>
                    <Link href="/register" className="btn btn-primary">
                        Register
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="user-profile-section" style={{
            padding: "2rem",
            background: "white",
            borderRadius: "1rem",
            border: "1px solid var(--color-border, #e2e8f0)",
            marginTop: "2rem",
            position: "relative"
        }}>
            <div
                onClick={() => setShowDropdown(!showDropdown)}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                    cursor: "pointer"
                }}
            >
                <div style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    fontWeight: "bold"
                }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.25rem" }}>
                        {user.name}
                    </h3>
                    <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>
                        {user.email}
                    </p>
                    <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
                        <span style={{
                            fontSize: "0.75rem",
                            padding: "0.25rem 0.5rem",
                            background: "var(--color-bg-secondary, #f1f5f9)",
                            borderRadius: "100px",
                            color: "var(--color-text-muted)"
                        }}>
                            Free Plan
                        </span>
                    </div>
                </div>
                <div style={{ marginLeft: "auto", color: "var(--color-text-muted)" }}>
                    ▼
                </div>
            </div>

            {showDropdown && (
                <div style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    marginTop: "0.5rem",
                    background: "white",
                    borderRadius: "12px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                    border: "1px solid var(--color-border)",
                    zIndex: 20,
                    overflow: "hidden"
                }}>
                    <Link href="/profile?tab=info" style={dropdownItemStyle}>
                        👤 My Profile
                    </Link>
                    <Link href="/profile?tab=lists" style={dropdownItemStyle}>
                        📚 My Lists
                    </Link>
                    <Link href="/profile?tab=liked" style={dropdownItemStyle}>
                        ❤️ Liked Articles
                    </Link>
                    <Link href="/profile?tab=settings" style={dropdownItemStyle}>
                        ⚙️ Settings
                    </Link>
                    <div style={{ borderTop: "1px solid var(--color-border)", margin: "0.25rem 0" }}></div>
                    <button onClick={logout} style={{ ...dropdownItemStyle, width: "100%", color: "var(--color-error, #ef4444)" }}>
                        🚪 Logout
                    </button>
                </div>
            )}
        </div>
    );
}

const dropdownItemStyle = {
    display: "block",
    padding: "1rem 1.5rem",
    color: "var(--color-text-main)",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: "500",
    background: "transparent",
    border: "none",
    textAlign: "left" as const,
    cursor: "pointer",
    transition: "background 0.2s ease"
};
