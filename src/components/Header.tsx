"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import LanguageSelector from "./LanguageSelector";

export default function Header() {
    const { user, logout } = useAuth();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header style={{
            borderBottom: "1px solid var(--color-border)",
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(12px)",
            position: "sticky",
            top: 0,
            zIndex: 100
        }}>
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "80px" }}>
                <Link href={user ? "/dashboard" : "/"} style={{ fontSize: "1.5rem", fontWeight: "800", letterSpacing: "-0.03em", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1.5rem" }}>⚗️</span>
                    Research<span style={{ color: "var(--color-primary)" }}>Distiller</span>
                </Link>

                <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                    {/* Language Selector in Header */}
                    <div className="header-language-selector">
                        <LanguageSelector variant="compact" />
                    </div>

                    {user ? (
                        <div style={{ position: "relative" }} ref={profileRef}>
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    padding: "0.5rem",
                                    borderRadius: "0.5rem",
                                    transition: "background 0.2s"
                                }}
                                className="hover:bg-gray-100"
                            >
                                <div style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    background: "var(--color-primary)",
                                    color: "white",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "1rem",
                                    fontWeight: "bold"
                                }}>
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div style={{ textAlign: "left", display: "none" }}>
                                    <span style={{ display: "block", fontWeight: "600", fontSize: "0.875rem" }}>{user.name}</span>
                                </div>
                                <span style={{ fontSize: "0.75rem", opacity: 0.5 }}>▼</span>
                            </button>

                            {isProfileOpen && (
                                <div style={{
                                    position: "absolute",
                                    top: "100%",
                                    right: 0,
                                    marginTop: "0.5rem",
                                    width: "240px",
                                    background: "white",
                                    border: "1px solid var(--color-border, #e2e8f0)",
                                    borderRadius: "0.75rem",
                                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                                    padding: "1rem",
                                    zIndex: 50
                                }}>
                                    <div style={{ paddingBottom: "1rem", borderBottom: "1px solid var(--color-border, #f1f5f9)", marginBottom: "1rem" }}>
                                        <p style={{ fontWeight: "600", color: "var(--color-text-main)" }}>{user.name}</p>
                                        <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>{user.email}</p>
                                    </div>

                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                        <Link href="/profile?tab=info" className="btn btn-ghost" style={{ justifyContent: "flex-start", padding: "0.5rem" }}>
                                            👤 My Profile
                                        </Link>
                                        <Link href="/profile?tab=lists" className="btn btn-ghost" style={{ justifyContent: "flex-start", padding: "0.5rem" }}>
                                            📚 My Lists
                                        </Link>
                                        <Link href="/profile?tab=liked" className="btn btn-ghost" style={{ justifyContent: "flex-start", padding: "0.5rem" }}>
                                            ❤️ Liked Articles
                                        </Link>
                                        <Link href="/profile?tab=settings" className="btn btn-ghost" style={{ justifyContent: "flex-start", padding: "0.5rem" }}>
                                            ⚙️ Settings
                                        </Link>
                                        <div style={{ borderTop: "1px solid var(--color-border)", margin: "0.25rem 0" }}></div>
                                        <button
                                            onClick={logout}
                                            className="btn btn-ghost"
                                            style={{
                                                justifyContent: "flex-start",
                                                padding: "0.5rem",
                                                color: "var(--color-error, #ef4444)",
                                                width: "100%",
                                                textAlign: "left"
                                            }}
                                        >
                                            🚪 Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                            <Link href="/login" className="btn btn-ghost">
                                Login
                            </Link>
                            <Link href="/register" className="btn btn-primary">
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
